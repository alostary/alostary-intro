import { useRef, useState, type FormEvent } from 'react';
import { AlertCircle, Check, Copy, Info } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { Resend } from 'resend';

interface ApplicationFormData {
  fullName: string;
  businessName: string;
  whatsappNumber: string;
  email: string;
  city: string;
  socialOrWebsite: string;
  productCategory: string;
  whatYouCreate: string;
  offersCustomisation: '' | 'Yes' | 'No' | 'Sometimes';
  approximateProducts: string;
  catalogueLink: string;
  additionalInfo: string;
  consent: boolean;
}

type FormErrors = Partial<Record<keyof ApplicationFormData, string>>;

type SubmissionState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'success'; message: string }
  | { status: 'unconfigured'; summary: string }
  | { status: 'error'; message: string };

const initialFormData: ApplicationFormData = {
  fullName: '',
  businessName: '',
  whatsappNumber: '',
  email: '',
  city: '',
  socialOrWebsite: '',
  productCategory: '',
  whatYouCreate: '',
  offersCustomisation: '',
  approximateProducts: '',
  catalogueLink: '',
  additionalInfo: '',
  consent: false,
};

function isValidUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  if (trimmed.startsWith('@')) return true;
  try {
    const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    const parsed = new URL(withProtocol);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function buildPlainTextSummary(data: ApplicationFormData): string {
  const lines = [
    'ALOSTARY Creator Application',
    `Full Name: ${data.fullName.trim()}`,
    `Business / Studio Name: ${data.businessName.trim() || 'Not provided'}`,
    `WhatsApp Number: ${data.whatsappNumber.trim()}`,
    `Email Address: ${data.email.trim() || 'Not provided'}`,
    `City / Location: ${data.city.trim()}`,
    `Instagram / Website: ${data.socialOrWebsite.trim() || 'Not provided'}`,
    `Product Category: ${data.productCategory || 'Not selected'}`,
    `What do you create?: ${data.whatYouCreate.trim() || 'Not provided'}`,
    `Offers customised products?: ${data.offersCustomisation || 'Not specified'}`,
    `Approx. number of products: ${data.approximateProducts.trim() || 'Not specified'}`,
    `Product Catalogue Link: ${data.catalogueLink.trim() || 'Not provided'}`,
    `Additional Information: ${data.additionalInfo.trim() || 'Not provided'}`,
    `Consent to be contacted: ${data.consent ? 'Yes' : 'No'}`,
  ];
  return lines.join('\n');
}

export function CreatorApplicationForm() {
  const [formData, setFormData] = useState<ApplicationFormData>(initialFormData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submission, setSubmission] = useState<SubmissionState>({ status: 'idle' });
  const [copied, setCopied] = useState(false);
  const lastSubmittedFingerprint = useRef<string>('');

  const updateField = <K extends keyof ApplicationFormData>(
    key: K,
    value: ApplicationFormData[K]
  ) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (submission.status === 'error' || submission.status === 'unconfigured') {
      setSubmission({ status: 'idle' });
    }
  };

  const validate = (data: ApplicationFormData): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!data.fullName.trim() || data.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const digitsOnly = data.whatsappNumber.replace(/\D/g, '');
    if (!data.whatsappNumber.trim()) {
      nextErrors.whatsappNumber = 'Please enter your WhatsApp number.';
    } else if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.whatsappNumber = 'Please enter a valid 10 to 15 digit WhatsApp number.';
    }

    if (data.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address or leave this field blank.';
    }

    if (!data.city.trim()) {
      nextErrors.city = 'Please enter your city or location.';
    }

    if (data.socialOrWebsite.trim() && !isValidUrl(data.socialOrWebsite)) {
      nextErrors.socialOrWebsite = 'Enter a valid URL or an Instagram @handle.';
    }

    if (data.catalogueLink.trim() && !isValidUrl(data.catalogueLink)) {
      nextErrors.catalogueLink = 'Please enter a valid link (e.g., https://...).';
    }

    if (data.approximateProducts.trim()) {
      const parsed = Number(data.approximateProducts);
      if (Number.isNaN(parsed) || parsed < 0 || !Number.isFinite(parsed)) {
        nextErrors.approximateProducts = 'Please enter a valid number of products.';
      }
    }

    if (!data.consent) {
      nextErrors.consent =
        'Please confirm that the ALOSTARY team may contact you regarding your application.';
    }

    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (submission.status === 'submitting') {
      return;
    }

    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorKey = Object.keys(validationErrors)[0];
      const fieldElement = document.getElementById(`field-${firstErrorKey}`);
      fieldElement?.focus();
      return;
    }

    const summary = buildPlainTextSummary(formData);
    const fingerprint = JSON.stringify(formData);

    if (lastSubmittedFingerprint.current === fingerprint && submission.status === 'success') {
      setSubmission({
        status: 'error',
        message: 'This application has already been submitted. Update your details if you wish to send a new enquiry.',
      });
      return;
    }

    const endpointUrl = siteConfig.formIntegration.endpointUrl.trim();
    if (!endpointUrl) {
      setSubmission({ status: 'unconfigured', summary });
      return;
    }

    setSubmission({ status: 'submitting' });

    try {
      const response = await fetch(endpointUrl, {
        method: siteConfig.formIntegration.method,
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify({
          ...formData,
          submittedAt: new Date().toISOString(),
          source: 'ALOSTARY Pre-Launch Creator Application',
        }),
      });

      console.log(response);
      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}`);
      }

      lastSubmittedFingerprint.current = fingerprint;
      setFormData(initialFormData);
      setErrors({});
      setSubmission({
        status: 'success',
        message:
          'Thank you. Your creator application has been received and our team will connect with you after review.',
      });
    } catch {
      setSubmission({
        status: 'error',
        message:
          'We could not submit your application right now. Please try again in a moment or reach out via the contact details below.',
      });
    }
  };

  const handleCopySummary = async (summary: string) => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const inputBaseClass =
    'mt-1.5 w-full rounded-sm border bg-white px-3.5 py-2.5 text-[15px] text-[#020120] placeholder:text-[#554336]/55 transition-colors focus:border-[#D96700] focus:outline-none focus:ring-1 focus:ring-[#D96700]';

  return (
    <section
      id="apply"
      className="border-b border-[#F0DFD0] bg-[#FFF7EF] py-20 sm:py-24 lg:py-28"
      aria-labelledby="apply-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="text-[13px] font-medium text-[#8F4E00]">Creator Application</p>
              <h2
                id="apply-heading"
                className="mt-3 font-editorial text-[clamp(1.95rem,3.1vw,2.7rem)] font-normal leading-[1.16] text-[#020120]"
              >
                Let’s bring your creations to more people.
              </h2>
              <p className="mt-5 max-w-[46ch] text-[15px] leading-[1.7] text-[#554336]">
                Tell us a little about your work. Our team will connect with you to explore
                the possibility of joining ALOSTARY’s initial creator network.
              </p>

              <div className="mt-8 space-y-4 border-t border-[#F0DFD0] pt-6 text-[13px] leading-relaxed text-[#554336]">
                <p>
                  <span className="font-semibold text-[#020120]">No obligation to join:</span>{' '}
                  This form is an initial introduction so we can understand your products and
                  start a conversation.
                </p>
                <p>
                  <span className="font-semibold text-[#020120]">Honest expectations:</span>{' '}
                  ALOSTARY is currently in pre-launch. Submitting an application does not
                  guarantee acceptance or immediate orders.
                </p>
                {/* {!siteConfig.formIntegration.endpointUrl && (
                  <p className="border border-[#F0DFD0] bg-white p-3.5 text-[12px] text-[#8F4E00]">
                    Integration note: Configure{' '}
                    <code className="font-mono">siteConfig.formIntegration.endpointUrl</code>{' '}
                    to connect this form to a live backend or form service. Until then, the
                    form validates entries and provides a copyable application summary
                    without claiming server storage.
                  </p>
                )} */}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-[#F0DFD0] bg-white p-6 sm:p-8 lg:p-10"
              aria-describedby="form-required-note"
            >
              <p id="form-required-note" className="mb-6 text-[13px] text-[#554336]">
                Fields marked with <span className="text-[#D96700]">*</span> are required.
              </p>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="field-fullName"
                    className="block text-[14px] font-medium text-[#020120]"
                  >
                    Full Name <span className="text-[#D96700]">*</span>
                  </label>
                  <input
                    id="field-fullName"
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    value={formData.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                    placeholder="e.g., Meera Sharma"
                    className={`${inputBaseClass} ${errors.fullName ? 'border-[#B42318]' : 'border-[#E6D1BE]'
                      }`}
                  />
                  {errors.fullName && (
                    <p id="error-fullName" className="mt-1.5 text-[12px] text-[#B42318]">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="field-businessName"
                    className="block text-[14px] font-medium text-[#020120]"
                  >
                    Business / Studio Name
                  </label>
                  <input
                    id="field-businessName"
                    name="businessName"
                    type="text"
                    autoComplete="organization"
                    value={formData.businessName}
                    onChange={(e) => updateField('businessName', e.target.value)}
                    placeholder="Optional"
                    className={`${inputBaseClass} border-[#E6D1BE]`}
                  />
                </div>

                <div>
                  <label
                    htmlFor="field-whatsappNumber"
                    className="block text-[14px] font-medium text-[#020120]"
                  >
                    WhatsApp Number <span className="text-[#D96700]">*</span>
                  </label>
                  <input
                    id="field-whatsappNumber"
                    name="whatsappNumber"
                    type="tel"
                    required
                    autoComplete="tel"
                    value={formData.whatsappNumber}
                    onChange={(e) => updateField('whatsappNumber', e.target.value)}
                    aria-invalid={Boolean(errors.whatsappNumber)}
                    aria-describedby={errors.whatsappNumber ? 'error-whatsappNumber' : undefined}
                    placeholder="e.g., +91 98XXXXXXXX"
                    className={`${inputBaseClass} ${errors.whatsappNumber ? 'border-[#B42318]' : 'border-[#E6D1BE]'
                      }`}
                  />
                  {errors.whatsappNumber && (
                    <p id="error-whatsappNumber" className="mt-1.5 text-[12px] text-[#B42318]">
                      {errors.whatsappNumber}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="field-email"
                    className="block text-[14px] font-medium text-[#020120]"
                  >
                    Email Address
                  </label>
                  <input
                    id="field-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    placeholder="Optional"
                    className={`${inputBaseClass} ${errors.email ? 'border-[#B42318]' : 'border-[#E6D1BE]'
                      }`}
                  />
                  {errors.email && (
                    <p id="error-email" className="mt-1.5 text-[12px] text-[#B42318]">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="field-city"
                    className="block text-[14px] font-medium text-[#020120]"
                  >
                    City / Location <span className="text-[#D96700]">*</span>
                  </label>
                  <input
                    id="field-city"
                    name="city"
                    type="text"
                    required
                    autoComplete="address-level2"
                    value={formData.city}
                    onChange={(e) => updateField('city', e.target.value)}
                    aria-invalid={Boolean(errors.city)}
                    aria-describedby={errors.city ? 'error-city' : undefined}
                    placeholder="e.g., Bikaner, Rajasthan"
                    className={`${inputBaseClass} ${errors.city ? 'border-[#B42318]' : 'border-[#E6D1BE]'
                      }`}
                  />
                  {errors.city && (
                    <p id="error-city" className="mt-1.5 text-[12px] text-[#B42318]">
                      {errors.city}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="field-socialOrWebsite"
                    className="block text-[14px] font-medium text-[#020120]"
                  >
                    Instagram Profile / Website
                  </label>
                  <input
                    id="field-socialOrWebsite"
                    name="socialOrWebsite"
                    type="text"
                    value={formData.socialOrWebsite}
                    onChange={(e) => updateField('socialOrWebsite', e.target.value)}
                    aria-invalid={Boolean(errors.socialOrWebsite)}
                    aria-describedby={
                      errors.socialOrWebsite ? 'error-socialOrWebsite' : undefined
                    }
                    placeholder="@yourstudio or https://..."
                    className={`${inputBaseClass} ${errors.socialOrWebsite ? 'border-[#B42318]' : 'border-[#E6D1BE]'
                      }`}
                  />
                  {errors.socialOrWebsite && (
                    <p id="error-socialOrWebsite" className="mt-1.5 text-[12px] text-[#B42318]">
                      {errors.socialOrWebsite}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="field-productCategory"
                    className="block text-[14px] font-medium text-[#020120]"
                  >
                    Product Category
                  </label>
                  <select
                    id="field-productCategory"
                    name="productCategory"
                    value={formData.productCategory}
                    onChange={(e) => updateField('productCategory', e.target.value)}
                    className={`${inputBaseClass} border-[#E6D1BE]`}
                  >
                    <option value="">Select a category</option>
                    {siteConfig.categoryDropdownOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="field-whatYouCreate"
                    className="block text-[14px] font-medium text-[#020120]"
                  >
                    What do you create?
                  </label>
                  <textarea
                    id="field-whatYouCreate"
                    name="whatYouCreate"
                    rows={3}
                    value={formData.whatYouCreate}
                    onChange={(e) => updateField('whatYouCreate', e.target.value)}
                    placeholder="Briefly describe your products, materials, or style."
                    className={`${inputBaseClass} border-[#E6D1BE]`}
                  />
                </div>

                <fieldset className="sm:col-span-2">
                  <legend className="block text-[14px] font-medium text-[#020120]">
                    Do you offer customised products?
                  </legend>
                  <div className="mt-2.5 flex flex-wrap gap-3">
                    {(['Yes', 'No', 'Sometimes'] as const).map((option) => {
                      const active = formData.offersCustomisation === option;
                      return (
                        <label
                          key={option}
                          className={`inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-sm border px-4 py-2 text-[14px] transition-colors ${active
                            ? 'border-[#D96700] bg-[#FFF1E4] font-medium text-[#020120]'
                            : 'border-[#E6D1BE] bg-white text-[#554336] hover:border-[#8F4E00]'
                            }`}
                        >
                          <input
                            type="radio"
                            name="offersCustomisation"
                            value={option}
                            checked={active}
                            onChange={() => updateField('offersCustomisation', option)}
                            className="accent-[#D96700]"
                          />
                          {option}
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <div>
                  <label
                    htmlFor="field-approximateProducts"
                    className="block text-[14px] font-medium text-[#020120]"
                  >
                    Approximate number of products available
                  </label>
                  <input
                    id="field-approximateProducts"
                    name="approximateProducts"
                    type="number"
                    min={0}
                    inputMode="numeric"
                    value={formData.approximateProducts}
                    onChange={(e) => updateField('approximateProducts', e.target.value)}
                    aria-invalid={Boolean(errors.approximateProducts)}
                    aria-describedby={
                      errors.approximateProducts ? 'error-approximateProducts' : undefined
                    }
                    placeholder="e.g., 15"
                    className={`${inputBaseClass} tabular-nums ${errors.approximateProducts ? 'border-[#B42318]' : 'border-[#E6D1BE]'
                      }`}
                  />
                  {errors.approximateProducts && (
                    <p
                      id="error-approximateProducts"
                      className="mt-1.5 text-[12px] text-[#B42318]"
                    >
                      {errors.approximateProducts}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="field-catalogueLink"
                    className="block text-[14px] font-medium text-[#020120]"
                  >
                    Product Catalogue Link
                  </label>
                  <input
                    id="field-catalogueLink"
                    name="catalogueLink"
                    type="url"
                    value={formData.catalogueLink}
                    onChange={(e) => updateField('catalogueLink', e.target.value)}
                    aria-invalid={Boolean(errors.catalogueLink)}
                    aria-describedby={
                      errors.catalogueLink ? 'error-catalogueLink' : undefined
                    }
                    placeholder="Optional (Drive, Notion, website)"
                    className={`${inputBaseClass} ${errors.catalogueLink ? 'border-[#B42318]' : 'border-[#E6D1BE]'
                      }`}
                  />
                  {errors.catalogueLink && (
                    <p id="error-catalogueLink" className="mt-1.5 text-[12px] text-[#B42318]">
                      {errors.catalogueLink}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="field-additionalInfo"
                    className="block text-[14px] font-medium text-[#020120]"
                  >
                    Additional Information
                  </label>
                  <textarea
                    id="field-additionalInfo"
                    name="additionalInfo"
                    rows={2}
                    value={formData.additionalInfo}
                    onChange={(e) => updateField('additionalInfo', e.target.value)}
                    placeholder="Optional — share lead times, questions, or anything else helpful."
                    className={`${inputBaseClass} border-[#E6D1BE]`}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="flex cursor-pointer items-start gap-3">
                    <input
                      id="field-consent"
                      name="consent"
                      type="checkbox"
                      checked={formData.consent}
                      onChange={(e) => updateField('consent', e.target.checked)}
                      aria-invalid={Boolean(errors.consent)}
                      aria-describedby={errors.consent ? 'error-consent' : undefined}
                      className="mt-1 h-4 w-4 shrink-0 rounded-sm border-[#E6D1BE] accent-[#D96700]"
                    />
                    <span className="text-[14px] leading-relaxed text-[#554336]">
                      I agree to be contacted by the ALOSTARY team regarding my creator
                      application. <span className="text-[#D96700]">*</span>
                    </span>
                  </label>
                  {errors.consent && (
                    <p id="error-consent" className="mt-1.5 text-[12px] text-[#B42318]">
                      {errors.consent}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-8">
                <button
                  type="submit"
                  disabled={submission.status === 'submitting'}
                  className="inline-flex min-h-[48px] w-full items-center justify-center rounded-sm bg-[#FF8812] px-7 py-3 text-[15px] font-semibold text-[#020120] transition-colors duration-150 hover:bg-[#D96700] hover:text-white disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
                >
                  {submission.status === 'submitting'
                    ? 'Submitting Application...'
                    : 'Apply to Become a Creator'}
                </button>
              </div>

              {submission.status === 'success' && (
                <div
                  role="status"
                  className="mt-6 flex items-start gap-3 border border-[#D9C2AD] bg-[#FFF7EF] p-4 text-[14px] leading-relaxed text-[#020120]"
                >
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#8F4E00]" aria-hidden="true" />
                  <p>{submission.message}</p>
                </div>
              )}

              {submission.status === 'error' && (
                <div
                  role="alert"
                  className="mt-6 flex items-start gap-3 border border-[#E5B8B3] bg-[#FEF6F5] p-4 text-[14px] leading-relaxed text-[#7A271A]"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                  <p>{submission.message}</p>
                </div>
              )}

              {submission.status === 'unconfigured' && (
                <div
                  role="status"
                  className="mt-6 border border-[#E6D1BE] bg-[#FFF7EF] p-5 text-[14px] leading-relaxed text-[#020120]"
                >
                  <div className="flex items-start gap-3">
                    <Info
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#8F4E00]"
                      aria-hidden="true"
                    />
                    <div className="space-y-3">
                      <p className="font-semibold text-[#020120]">
                        Your details passed validation, but this form is not yet connected to
                        a submission backend.
                      </p>
                      <p className="text-[13px] text-[#554336]">
                        Your application has <strong>not</strong> been saved or sent. To go
                        live, configure{' '}
                        <code className="font-mono text-[#8F4E00]">
                          siteConfig.formIntegration.endpointUrl
                        </code>{' '}
                        with your preferred backend endpoint. Meanwhile, you can copy your
                        formatted application details below.
                      </p>
                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => handleCopySummary(submission.summary)}
                          className="inline-flex min-h-[40px] items-center gap-2 rounded-sm border border-[#D9C2AD] bg-white px-4 py-2 text-[13px] font-medium text-[#020120] transition-colors hover:bg-[#FFF1E4]"
                        >
                          {copied ? (
                            <>
                              <Check className="h-4 w-4 text-[#8F4E00]" aria-hidden="true" />
                              Summary copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-4 w-4 text-[#8F4E00]" aria-hidden="true" />
                              Copy application summary
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
