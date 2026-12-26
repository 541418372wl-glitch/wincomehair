import { useCallback, useRef, useState } from 'react';
import InquiryChallenge from './InquiryChallenge';
import { readSessionAiAttribution } from '../lib/aiReferral';
import { waLink } from '../lib/whatsapp';
import { trackGenerateLead, readAnalyticsConsentSnapshot } from '../lib/analytics';
import { inquiryProductCategory } from '../data/productInquiry';
import { selectedClawStockTerms, selectedProductStyles } from '../data/selectedProductStyles';

const SAMPLE_STOCK_OPTION = {
  value: 'sample-stock-below-moq',
  label: 'Sample / in-stock items (below production MOQ)',
};

const VOLUME_OPTIONS = {
  '1500-1999': { value: '1500-1999', label: '1,500–1,999 pcs' },
  '1000-1999': { value: '1000-1999', label: '1,000–1,999 pcs' },
  '2000-4999': { value: '2000-4999', label: '2,000–4,999 pcs' },
  '5000+': { value: '5000+', label: '5,000+ pcs (High Volume)' },
};

const DEFAULT_QUANTITY_OPTIONS = [
  SAMPLE_STOCK_OPTION,
  { value: '200-999', label: '200–999 pcs' },
  VOLUME_OPTIONS['1000-1999'],
  VOLUME_OPTIONS['2000-4999'],
  VOLUME_OPTIONS['5000+'],
];

const STOCK_CLAW_QUANTITY_OPTIONS = [
  { value: SAMPLE_STOCK_OPTION.value, label: 'Sample inquiry' },
  { value: '500-999', label: '500–999 pcs' },
  VOLUME_OPTIONS['1000-1999'],
  VOLUME_OPTIONS['2000-4999'],
  VOLUME_OPTIONS['5000+'],
];

const CUSTOM_MOQ_BY_PRODUCT_TYPE = {
  headbands: {
    message: 'Custom production MOQ: 1,000 pcs.',
    options: [SAMPLE_STOCK_OPTION, VOLUME_OPTIONS['1000-1999'], VOLUME_OPTIONS['2000-4999'], VOLUME_OPTIONS['5000+']],
  },
  scrunchies: {
    message: 'Custom production MOQ: 1,500 pcs.',
    options: [SAMPLE_STOCK_OPTION, VOLUME_OPTIONS['1500-1999'], VOLUME_OPTIONS['2000-4999'], VOLUME_OPTIONS['5000+']],
  },
  bows: {
    message: 'Custom production MOQ: 1,500 pcs.',
    options: [SAMPLE_STOCK_OPTION, VOLUME_OPTIONS['1500-1999'], VOLUME_OPTIONS['2000-4999'], VOLUME_OPTIONS['5000+']],
  },
  'claw-clips': {
    message: 'Custom production MOQ: 1,000 pcs per design per color.',
    options: [SAMPLE_STOCK_OPTION, VOLUME_OPTIONS['1000-1999'], VOLUME_OPTIONS['2000-4999'], VOLUME_OPTIONS['5000+']],
  },
  pins: {
    message: 'Custom production MOQ: 2,000 pcs per design per color.',
    options: [SAMPLE_STOCK_OPTION, VOLUME_OPTIONS['2000-4999'], VOLUME_OPTIONS['5000+']],
  },
};

const materialOptions = [
  ['pc', 'PC (Polycarbonate)', /\bpc\b|polycarbonate/i],
  ['abs', 'ABS Plastic', /\babs\b/i],
  ['acrylic', 'Acrylic', /acrylic/i],
  ['acetate', 'Cellulose Acetate', /acetate/i],
  ['metal', 'Zinc Alloy / Metal', /zinc alloy|stainless|metal/i],
  ['silk', '100% Mulberry Silk', /silk/i],
  ['satin', 'Polyester Satin', /\bpolyester\s+satin\b/i],
  ['cotton', 'Organic Cotton', /cotton/i],
  ['velvet', 'Velvet', /velvet/i],
  ['polyester', 'Polyester / Stretch Fabric', /\bpolyester\b/i],
];

function listedMaterial(product) {
  return product?.material || product?.facts?.find(([label]) => /^(material|fabric)$/i.test(label))?.[1];
}

function productMaterial(product) {
  const specification = listedMaterial(product);
  if (!specification || specification.includes(' / ')) return '';
  // Satin and stretch alone do not identify a fiber.
  return materialOptions.find(([, , pattern]) => pattern.test(specification))?.[0] || '';
}

export default function InquiryForm({
  selectedProduct = null, presetCategory = '', fromClawComparison = false,
  idPrefix = '', formId = 'stock-inquiry', lazyChallenge = false, children,
}) {
  const fieldId = name => idPrefix + name;
  const [dismissedProduct, setDismissedProduct] = useState(null);
  const [showOptionalSpecs, setShowOptionalSpecs] = useState(false);
  const [shouldMountChallenge, setShouldMountChallenge] = useState(false);
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const submissionInFlight = useRef(false);
  const submissionBlocked = useRef(false);
  const [submitError, setSubmitError] = useState(null);
  const [submissionUnknown, setSubmissionUnknown] = useState(false);
  const verificationToken = useRef('');
  const [verified, setVerified] = useState(false);
  const [challengeReset, setChallengeReset] = useState(0);
  const [formStartedAt] = useState(() => Date.now());
  const [draft, setForm] = useState({
    name: '', company: '', email: '', phone: '',
    productType: null, quantity: '', material: null, logoPlacement: '',
    dimensions: '', message: '', targetMarket: '', timeline: '', website: '',
  });

  const presetType = inquiryProductCategory(selectedProduct) || presetCategory || (fromClawComparison ? 'claw-clips' : '');
  const productType = draft.productType ?? presetType;
  const inquiryProduct = selectedProduct && selectedProduct.slug !== dismissedProduct
    && productType === inquiryProductCategory(selectedProduct) ? selectedProduct : null;
  const form = { ...draft, productType, material: draft.material ?? productMaterial(inquiryProduct) };
  const stockMinimum = inquiryProduct?.facts?.find(([label]) => label === 'Stock MOQ')?.[1];
  const selectedTerms = [listedMaterial(inquiryProduct), stockMinimum && `Stock MOQ: ${stockMinimum}`]
    .filter(Boolean).join(' · ');

  const update = (field, value) => {
    if (field === 'productType' && inquiryProduct && value !== productType) setDismissedProduct(inquiryProduct.slug);
    setForm(prev => ({
      ...prev,
      [field]: value,
      ...(field === 'productType' ? { quantity: '' } : {}),
    }));
  };
  const activeMoqPolicy = inquiryProduct && !inquiryProduct.customProduction
    ? null
    : CUSTOM_MOQ_BY_PRODUCT_TYPE[form.productType];
  const stockClawInquiry = form.productType === 'claw-clips' && (
    fromClawComparison || selectedProductStyles['hair-claw-clips'].items.some(style => style.id === inquiryProduct?.id)
  );
  const quantityOptions = stockClawInquiry ? STOCK_CLAW_QUANTITY_OPTIONS : activeMoqPolicy?.options || DEFAULT_QUANTITY_OPTIONS;
  const validQuantity = quantityOptions.some(option => option.value === form.quantity);
  const coreFieldsValid = Boolean(form.productType && validQuantity && form.name.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()));
  const updateVerificationToken = useCallback((token) => {
    verificationToken.current = token;
    setVerified(Boolean(token));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submissionInFlight.current || submissionBlocked.current) return;
    if (step === 4 || !coreFieldsValid) return;
    // Honeypot: silently drop bot submissions
    if (form.website) return;
    const turnstileToken = verificationToken.current;
    if (!turnstileToken) return;
    submissionInFlight.current = true;
    updateVerificationToken('');
    setSubmitting(true);
    setSubmitError(null);

    const attribution = readSessionAiAttribution();
    const record = {
      name: form.name,
      company: form.company || null,
      email: form.email,
      phone: form.phone || null,
      product_type: form.productType,
      product_slug: inquiryProduct?.slug || null,
      ai_platform: attribution?.ai_platform || null,
      landing_path: attribution?.landing_path || null,
      quantity: form.quantity || null,
      material: form.material || null,
      logo_placement: form.logoPlacement || null,
      target_market: form.targetMarket || null,
      timeline: form.timeline || null,
      dimensions: form.dimensions || null,
      message: inquiryProduct
        ? `Product: ${inquiryProduct.title}\nProduct page: https://wincomehair.com/products/${inquiryProduct.slug}\n\n${form.message}`.trim()
        : form.message || null,
      form_fill_time_ms: Date.now() - formStartedAt,
    };

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 35_000);
    try {
      const res = await fetch('/api/notify-inquiry', {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          record, turnstileToken,
          diagnostics: { version: '2', consentAtSubmit: readAnalyticsConsentSnapshot() },
        }),
      });
      const result = await res.json().catch(() => ({ submissionStatus: 'unknown' }));
      if (!res.ok || result.ok !== true || result.accepted !== true || result.submissionStatus !== 'accepted') {
        const submissionError = new Error('Inquiry acceptance was not confirmed');
        submissionError.requestId = result.requestId || res.headers.get('x-request-id');
        submissionError.submissionStatus = result.submissionStatus || 'unknown';
        throw submissionError;
      }

      void trackGenerateLead({
        submission: result,
        productType: form.productType,
        productId: inquiryProduct?.slug,
        aiPlatform: attribution?.ai_platform,
        quantity: form.quantity,
        targetMarket: form.targetMarket,
      });
      setStep(4);
    } catch (error) {
      const requestId = error?.requestId;
      const unconfirmed = error?.submissionStatus === 'unknown'
        || ['TimeoutError', 'AbortError', 'TypeError'].includes(error?.name);
      submissionBlocked.current = unconfirmed;
      setSubmissionUnknown(unconfirmed);
      setSubmitError(
        `${unconfirmed
          ? 'We could not confirm your submission. Please contact us via WhatsApp before submitting again.'
          : 'Failed to submit. Please try again or contact us via WhatsApp.'}${requestId ? ` Reference: ${requestId}` : ''}`,
      );
    } finally {
      clearTimeout(timeout);
      submissionInFlight.current = false;
      setSubmitting(false);
      setChallengeReset(value => value + 1);
    }
  };

  const showChallenge = !submissionUnknown && Boolean(shouldMountChallenge || form.email
    || (lazyChallenge ? form.name || form.quantity || form.message : form.productType));

  return <>
    {children?.(inquiryProduct)}
    {step === 4 ? (
      <div className="text-center bg-white p-5 sm:p-16 border border-bronze/10">
        <div className="w-16 h-16 mx-auto mb-6 bg-navy flex items-center justify-center">
          <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5"/></svg>
        </div>
        <h2 className="text-display-sm text-navy mb-4">Thank You for Your Request</h2>
        <p className="text-tan text-lg max-w-md mx-auto leading-relaxed">
          Your submission has been accepted for processing. If you have not heard from us within 24 hours, please contact us via WhatsApp.
        </p>
        <a href={waLink('Hello WINCOME, I would like to follow up on my hair accessories quote request.')} target="_blank" rel="noopener noreferrer" data-analytics-location="contact_follow_up" className="btn-whatsapp mt-6">
          Contact us on WhatsApp →
        </a>
      </div>
    ) : (
      <form
        id={formId}
        onSubmit={handleSubmit}
        onFocusCapture={() => setShouldMountChallenge(true)}
        onPointerDownCapture={() => setShouldMountChallenge(true)}
        className={lazyChallenge ? "min-w-0 space-y-5" : "bg-white p-5 sm:p-8 md:p-16 border border-bronze/10 scroll-mt-28 space-y-6"}
      >
        {inquiryProduct ? <div className="selected-inquiry-summary">
          <p>Product inquiry</p>
          <strong>{inquiryProduct.title}</strong>
          {selectedTerms && <p>{selectedTerms}</p>}
          {inquiryProduct.moq && <p>{inquiryProduct.customProduction ? 'Custom production MOQ' : 'MOQ'}: {inquiryProduct.moq}</p>}
          <button type="button" disabled={submitting} onClick={() => {
            if (submissionInFlight.current) return;
            setDismissedProduct(inquiryProduct.slug);
            setForm(prev => ({ ...prev, productType, quantity: '' }));
          }}>Remove product selection</button>
        </div> : null}
        <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor={fieldId('productType')} className="block text-xs tracking-wider uppercase text-tan mb-1">Product Category *</label>
              <select
                id={fieldId('productType')}
                name="productType"
                required
                value={form.productType}
                onChange={e => update('productType', e.target.value)}
                className="input-field"
              >
                <option value="">Select product type...</option>
                <option value="claw-clips">Hair Claws & Clips</option>
                <option value="headbands">Headbands</option>
                <option value="scrunchies">Scrunchies & Hair Ties</option>
                <option value="bows">Hair Bows & Ribbons</option>
                <option value="pins">Hair Clips & Barrettes</option>
                <option value="other">Multiple Types / Other</option>
              </select>
              {stockClawInquiry ? (
                <p id={fieldId('claw-stock-terms')} className="mt-2 text-sm leading-relaxed text-bronze" role="status">
                  {fromClawComparison ? 'For the three styles in the comparison, stock orders start at ' : 'Stock orders start at '}{selectedClawStockTerms}
                </p>
              ) : activeMoqPolicy && (
                <p className="mt-2 text-sm leading-relaxed text-bronze/80" role="status">
                  {activeMoqPolicy.message} Samples and in-stock items may be available below this minimum.
                </p>
              )}
            </div>
            <div>
              <label htmlFor={fieldId('quantity')} className="block text-xs tracking-wider uppercase text-tan mb-1">{stockClawInquiry ? 'Total order quantity *' : 'Estimated Quantity *'}</label>
              <select
                id={fieldId('quantity')}
                name="quantity"
                aria-describedby={stockClawInquiry ? [fieldId('claw-stock-terms'), fieldId('claw-quantity-help')].join(' ') : undefined}
                required
                value={validQuantity ? form.quantity : ''}
                onChange={e => update('quantity', e.target.value)}
                className="input-field"
              >
                <option value="">Select quantity range...</option>
                {quantityOptions.map(option => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
              {stockClawInquiry && (
                <p id={fieldId('claw-quantity-help')} className="mt-2 text-sm leading-relaxed text-bronze">
                  Include every style and color. For one style, 1 color × 500 = 500 pieces and 3 colors × 500 = 1,500 pieces.
                </p>
              )}
            </div>
            <div>
              <label htmlFor={fieldId('name')} className="block text-xs tracking-wider uppercase text-tan mb-1">Your Name *</label>
              <input id={fieldId('name')} name="name" required type="text" autoComplete="name" value={form.name} onChange={e => update('name', e.target.value)} placeholder="Full name" className="input-field" />
            </div>
            <div>
              <label htmlFor={fieldId('email')} className="block text-xs tracking-wider uppercase text-tan mb-1">Work Email *</label>
              <input id={fieldId('email')} name="email" required type="email" autoComplete="email" value={form.email} onChange={e => update('email', e.target.value)} placeholder="you@company.com" className="input-field" />
            </div>
        </div>
        <div>
          <label htmlFor={fieldId('message')} className="block text-xs tracking-wider uppercase text-tan mb-1">Additional Message</label>
          <textarea id={fieldId('message')} name="message" rows="3" value={form.message} onChange={e => update('message', e.target.value)} placeholder={stockClawInquiry ? 'List your chosen styles, colors and pieces per color. Add any logo or packaging requests.' : 'Tell us about your project, reference images, or specific requirements...'} className="input-field" />
        </div>

        <button type="button" disabled={submitting} aria-expanded={showOptionalSpecs} aria-controls={fieldId('optional-specs')}
          onClick={() => setShowOptionalSpecs(open => !open)} className="btn-outline w-full sm:w-auto">
          Add optional specs (Material, Logo, Dimensions, Target Market, Timeline)
        </button>
        <div id={fieldId('optional-specs')} hidden={!showOptionalSpecs}>
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor={fieldId('material')} className="block text-xs tracking-wider uppercase text-tan mb-1">Material Preference</label>
              <select id={fieldId('material')} name="material" value={form.material} onChange={e => update('material', e.target.value)} className="input-field">
                <option value="">Select material...</option>
                {materialOptions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                <option value="not-sure">Not Sure — Need Recommendation</option>
              </select>
            </div>
            <div>
              <label htmlFor={fieldId('logoPlacement')} className="block text-xs tracking-wider uppercase text-tan mb-1">Logo Placement</label>
              <select id={fieldId('logoPlacement')} name="logoPlacement" value={form.logoPlacement} onChange={e => update('logoPlacement', e.target.value)} className="input-field">
                <option value="">Select placement...</option>
                <option value="center">Product Center</option>
                <option value="side">Side / Edge</option>
                <option value="all-over">All-Over Print</option>
                <option value="packaging-only">Packaging Only</option>
                <option value="no-logo">No Logo</option>
              </select>
            </div>
            <div>
              <label htmlFor={fieldId('targetMarket')} className="block text-xs tracking-wider uppercase text-tan mb-1">Target Market</label>
              <select id={fieldId('targetMarket')} name="targetMarket" value={form.targetMarket} onChange={e => update('targetMarket', e.target.value)} className="input-field">
                <option value="">Select market...</option>
                <option>North America</option>
                <option>Europe / UK</option>
                <option>Australia / NZ</option>
                <option>Middle East</option>
                <option>Southeast Asia</option>
                <option>Latin America</option>
                <option>Other / Global</option>
              </select>
            </div>
            <div>
              <label htmlFor={fieldId('timeline')} className="block text-xs tracking-wider uppercase text-tan mb-1">Expected Lead Time</label>
              <select id={fieldId('timeline')} name="timeline" value={form.timeline} onChange={e => update('timeline', e.target.value)} className="input-field">
                <option value="">Select timeline...</option>
                <option>ASAP (within 2 weeks)</option>
                <option>1 month</option>
                <option>2-3 months</option>
                <option>Just planning / researching</option>
              </select>
            </div>
            <div>
              <label htmlFor={fieldId('dimensions')} className="block text-xs tracking-wider uppercase text-tan mb-1">Approx. Dimensions (L×W×H cm)</label>
              <input id={fieldId('dimensions')} name="dimensions" type="text" value={form.dimensions} onChange={e => update('dimensions', e.target.value)} placeholder="e.g. 10×5×3 cm" className="input-field" />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor={fieldId('company')} className="block text-xs tracking-wider uppercase text-tan mb-1">Company / Brand</label>
              <input id={fieldId('company')} name="company" type="text" autoComplete="organization" value={form.company} onChange={e => update('company', e.target.value)} placeholder="Your company" className="input-field" />
            </div>
            <div>
              <label htmlFor={fieldId('phone')} className="block text-xs tracking-wider uppercase text-tan mb-1">Phone / WhatsApp</label>
              <input id={fieldId('phone')} name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={e => update('phone', e.target.value)} placeholder="+1 234 567 8900" className="input-field" />
            </div>
          </div>
            {/* Honeypot — hidden from humans */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor={fieldId('website')}>Website</label>
              <input id={fieldId('website')} name="website" type="text" value={form.website} onChange={e => update('website', e.target.value)} tabIndex={-1} autoComplete="off" />
            </div>
            <p className="text-xs text-tan leading-relaxed">
              We use your details to respond to your inquiry and verify this form against spam, with support from our form and security service providers. See our <a href="/privacy" className="text-gold underline">Privacy Policy</a> for details.
            </p>
            {showChallenge && <InquiryChallenge onTokenChange={updateVerificationToken} resetKey={challengeReset} />}
            <div className="space-y-4 pt-4">
              {submitError && <p role="alert" className="text-red-500 text-xs">{submitError}</p>}
              {submissionUnknown && (
                <div className="space-y-3">
                  <a href={waLink('Hello WINCOME, my quote form submission was not confirmed. Could you check whether it reached you?')} target="_blank" rel="noopener noreferrer" data-analytics-location="contact_unconfirmed" className="btn-whatsapp w-full sm:w-auto justify-center">
                    Check with us on WhatsApp →
                  </a>
                  <button type="button" className="block text-xs text-gold underline" onClick={() => {
                    submissionBlocked.current = false;
                    setSubmissionUnknown(false);
                    setSubmitError(null);
                  }}>
                    I have checked with WINCOME and need to resend
                  </button>
                </div>
              )}
              <div className="flex flex-col gap-4 sm:flex-row sm:justify-between">
                <button type="submit" disabled={submitting || !coreFieldsValid || !verified || submissionUnknown} className="btn-primary w-full sm:w-auto justify-center text-base px-6 sm:px-12 py-5 disabled:opacity-50">
                  {submitting ? 'Submitting...' : <>Send My Request <span className="ml-1">→</span></>}
                </button>
              </div>
              <p className="text-xs text-tan">We reply with tiered EXW/FOB unit pricing, color-split MOQ confirmation, and sample terms — no spam.</p>
            </div>
        </div>
      </form>
    )}
  </>;
}
