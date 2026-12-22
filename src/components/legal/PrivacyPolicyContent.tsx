'use client';

import React from 'react';
import Link from 'next/link';
import { Lock, ArrowRight } from 'lucide-react';

interface PrivacyPolicyContentProps {
  onSwitchToTerms?: () => void;
}

const PRIVACY_DEFINITIONS: Array<{ term: string; definition: string }> = [
  {
    term: 'Personal Data',
    definition:
      'Any information relating to an identified or identifiable individual. An identifiable individual is one who can be recognised, directly or indirectly, by reference to a name, identification number, location data, an online identifier, or one or more factors specific to the physical, physiological, genetic, psychological, cultural, social, or economic identity of that individual.',
  },
  {
    term: 'Sensitive Personal Data',
    definition:
      "Personal data revealing racial or ethnic origin, religious or philosophical beliefs, political opinions, trade union membership, genetic data, biometric data processed for identification purposes, data concerning health, or data concerning an individual's sex life or sexual orientation.",
  },
  {
    term: 'Data Subject',
    definition:
      'An identified or identifiable individual to whom personal data relates. In the context of this Policy, this typically refers to you our customer or prospective customer.',
  },
  {
    term: 'Data Controller',
    definition:
      'A person who, alone or jointly with others, determines the purposes and means of processing personal data. Axoora acts as a Data Controller in respect of the personal data collected through our services.',
  },
  {
    term: 'Data Processor',
    definition:
      'A person who processes personal data on behalf of a Data Controller, other than an employee of the Data Controller.',
  },
  {
    term: 'Processing',
    definition:
      'Any operation or set of operations performed on personal data, whether by automated means or otherwise, including collection, recording, organisation, structuring, storage, adaptation, alteration, retrieval, consultation, use, disclosure by transmission, dissemination, alignment, combination, restriction, erasure, or destruction.',
  },
  {
    term: 'Consent',
    definition:
      "Any freely given, specific, informed, and unambiguous indication of a Data Subject's wishes by which the Data Subject, through a statement or a clear affirmative action, signifies agreement to the processing of personal data relating to him or her.",
  },
  {
    term: 'Personal Data Breach',
    definition:
      'A breach of security leading to the accidental or unlawful destruction, loss, alteration, unauthorised disclosure of, or access to, personal data transmitted, stored, or otherwise processed.',
  },
  {
    term: 'NDPC',
    definition:
      'The Nigeria Data Protection Commission, established under the NDPA as the independent regulatory authority responsible for overseeing data protection compliance in Nigeria.',
  },
  {
    term: 'DPO',
    definition:
      'Data Protection Officer, the individual designated by Axoora in accordance with Section 32 of the NDPA to oversee our data protection strategy and ensure compliance with applicable data protection requirements.',
  },
];

const LAWFUL_BASIS_ROWS: Array<{ activity: string; basis: string }> = [
  {
    activity: 'Account opening, identity verification, and Know Your Customer (KYC) checks',
    basis:
      'Necessary for the performance of a contract to which you are a party; Compliance with a legal obligation.',
  },
  {
    activity: 'Loan application processing, credit assessment, and disbursement',
    basis:
      'Necessary for the performance of a contract; Legitimate interests (responsible lending and portfolio management)',
  },
  {
    activity: 'Transaction processing, account management, and payment facilitation',
    basis: 'Necessary for the performance of a contract to which you are a party',
  },
  {
    activity: 'Customer support and complaint resolution',
    basis:
      'Necessary for the performance of a contract; Legitimate interests (service quality and customer satisfaction)',
  },
  {
    activity:
      'Anti-money laundering (AML), combating the financing of terrorism (CFT), and suspicious transaction reporting',
    basis:
      'Compliance with a legal obligation (Money Laundering (Prevention and Prohibition) Act 2022, CBN AML/CFT regulations)',
  },
  {
    activity: 'Sending promotional offers, product updates, and service notifications',
    basis: 'Consent (which you may withdraw at any time)',
  },
  {
    activity: 'Regulatory reporting to the CBN, NFIU, and other competent authorities',
    basis: 'Compliance with a legal obligation',
  },
];

export const PrivacyPolicyContent: React.FC<PrivacyPolicyContentProps> = ({
  onSwitchToTerms,
}) => {
  return (
    <div className="flex flex-col gap-8 text-[15px] leading-[1.7] text-[#4c5866] dark:text-slate-300">
      <div className="bg-white dark:bg-slate-900 border border-[#dde3ea] dark:border-slate-800 rounded-[24px] p-6 sm:p-10 shadow-xs flex flex-col gap-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#edf1f7] dark:border-slate-800">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#0976da] block">
              Legal · Privacy Policy
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161c22] dark:text-white mt-1">
              Data Protection &amp; Privacy Policy
            </h2>
            <p className="text-sm text-[#4c5866] dark:text-slate-400 mt-1">
              Last Updated: August 6, 2026. Designed for compliant distribution on Apple App Store &amp; Google Play.
            </p>
          </div>
          {onSwitchToTerms ? (
            <button
              type="button"
              onClick={onSwitchToTerms}
              className="px-4 py-2.5 rounded-xl bg-[#ebf5ff] hover:bg-[#d6ebff] text-[#043e97] font-bold text-xs inline-flex items-center gap-1.5 shrink-0 cursor-pointer transition"
            >
              <span>View Terms of Service</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <Link
              href="/terms"
              className="px-4 py-2.5 rounded-xl bg-[#ebf5ff] hover:bg-[#d6ebff] text-[#043e97] font-bold text-xs inline-flex items-center gap-1.5 shrink-0 transition"
            >
              <span>View Terms of Service</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>

        {/* Privacy Highlights */}
        <div className="bg-[#f7f9fb] dark:bg-slate-800/60 border border-[#dde3ea] dark:border-slate-700 rounded-2xl p-5 sm:p-6">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#043e97] dark:text-[#53a8f5] mb-3">
            <Lock className="w-4 h-4" />
            <span>Privacy Highlights</span>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
            <li>
              <strong className="text-[#161c22] dark:text-white">Bank-Grade Security:</strong> TLS/SSL and AES-256 encryption protects your data.
            </li>
            <li>
              <strong className="text-[#161c22] dark:text-white">No Data Selling:</strong> We never sell your personal information or transaction histories.
            </li>
            <li>
              <strong className="text-[#161c22] dark:text-white">Full Control:</strong> Exercise your rights under the NDPA by contacting our DPO.
            </li>
            <li>
              <strong className="text-[#161c22] dark:text-white">Consent-Based AI:</strong> Chat or voice data is sent to OpenAI (our AI provider) only with your consent, is encrypted, and is not used to train models. OpenAI offers protection equivalent to ours.
            </li>
          </ul>
        </div>

        {/* PART 1 */}
        <div className="flex flex-col gap-3">
          <h3 className="text-xl font-bold text-[#161c22] dark:text-white">PART 1: ABOUT THIS POLICY</h3>
          <p>
            Axoora Financial Technologies Limited (“Axoora”, “we”, “us”, “our”) is a digital microfinance financial technology company incorporated under the laws of the Federal Republic of Nigeria. We deliver accessible, technology-driven microfinance services, including savings, micro-loans, and digital payments, through a strategic partnership with Rubies Microfinance Bank Limited, a Microfinance Bank duly licensed by the Central Bank of Nigeria (“CBN”) and insured by the Nigeria Deposit Insurance Corporation (“Rubies MFB” or our “MFB Partner”). We are committed to embedding data protection into every aspect of our operations from inception.
          </p>
          <p>
            This Data Protection and Privacy Policy (“Policy”) describes how we collect, store, use, share, and safeguard your personal data when you interact with our mobile application, website, or any other communication channel through which you engage with us. The Policy applies to all individuals whose personal data we process, including current and prospective customers, loan applicants, mobile application users, website visitors, and any other persons who provide personal data to us.
          </p>
          <p>
            This Policy is binding on all Axoora personnel including directors, employees, contractors, and third-party agents and on all data processing activities carried out on our behalf. It has been developed in compliance with the Nigeria Data Protection Act 2023 (“NDPA”), subsidiary legislation issued by the Nigeria Data Protection Commission (“NDPC”), and the CBN Consumer Protection Regulations 2019 on data protection and privacy.
          </p>
        </div>

        {/* PART 2 */}
        <div className="flex flex-col gap-4 pt-4 border-t border-[#edf1f7] dark:border-slate-800">
          <h3 className="text-xl font-bold text-[#161c22] dark:text-white">PART 2: DEFINITIONS</h3>
          <p>The following terms used throughout this Policy carry the meanings set out below:</p>
          <div className="overflow-x-auto border border-[#dde3ea] dark:border-slate-800 rounded-2xl">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#f7f9fb] dark:bg-slate-800/80 border-b border-[#dde3ea] dark:border-slate-700">
                  <th className="py-3 px-4 font-bold text-[#161c22] dark:text-white w-1/4">Term</th>
                  <th className="py-3 px-4 font-bold text-[#161c22] dark:text-white">Definition</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#edf1f7] dark:divide-slate-800">
                {PRIVACY_DEFINITIONS.map((row) => (
                  <tr key={row.term}>
                    <td className="py-3 px-4 font-bold text-[#161c22] dark:text-white align-top">
                      {row.term}
                    </td>
                    <td className="py-3 px-4 text-[#4c5866] dark:text-slate-300 align-top">
                      {row.definition}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* PART 3 */}
        <div className="flex flex-col gap-3 pt-4 border-t border-[#edf1f7] dark:border-slate-800">
          <h3 className="text-xl font-bold text-[#161c22] dark:text-white">
            PART 3: DATA PROTECTION PRINCIPLES
          </h3>
          <p>We adhere to the six core data protection principles established by the NDPA. In all our processing activities, we ensure that personal data is:</p>
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li><strong className="text-[#161c22] dark:text-white">Processed lawfully, fairly, and in a transparent manner</strong> — we maintain clear legal grounds for every processing activity and communicate openly with you about how your data is handled.</li>
            <li><strong className="text-[#161c22] dark:text-white">Collected for specified, explicit, and legitimate purposes</strong> — we only gather personal data for clearly defined objectives and do not further process it in ways that conflict with those objectives.</li>
            <li><strong className="text-[#161c22] dark:text-white">Adequate, relevant, and limited to what is necessary</strong> — we collect only the minimum personal data required for each stated purpose and avoid gathering information that is excessive or disproportionate.</li>
            <li><strong className="text-[#161c22] dark:text-white">Accurate and, where necessary, kept up to date</strong> — we take reasonable steps to ensure that inaccurate data is corrected or deleted promptly, and we provide you with mechanisms to update your information.</li>
            <li><strong className="text-[#161c22] dark:text-white">Kept in identifiable form for no longer than necessary</strong> — once your personal data is no longer required for the purpose for which it was collected, we either delete it or render it anonymous in accordance with our retention schedule set out in Part 11 of this Policy.</li>
            <li><strong className="text-[#161c22] dark:text-white">Processed with appropriate security</strong> — we implement suitable technical and organisational measures to protect personal data from unauthorised or unlawful processing and from accidental loss, destruction, or damage, as further detailed in Part 9 of this Policy.</li>
          </ul>
        </div>

        {/* PART 4 */}
        <div className="flex flex-col gap-4 pt-4 border-t border-[#edf1f7] dark:border-slate-800">
          <h3 className="text-xl font-bold text-[#161c22] dark:text-white">
            PART 4: LAWFUL BASIS FOR PROCESSING
          </h3>
          <p>
            The NDPA sets out six lawful bases on which personal data may be processed: consent, contractual necessity, legal obligation, vital interests, public interest, and legitimate interests. The table below maps each of our key processing activities to the applicable lawful basis:
          </p>
          <div className="overflow-x-auto border border-[#dde3ea] dark:border-slate-800 rounded-2xl">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#f7f9fb] dark:bg-slate-800/80 border-b border-[#dde3ea] dark:border-slate-700">
                  <th className="py-3 px-4 font-bold text-[#161c22] dark:text-white w-1/2">Processing Activity</th>
                  <th className="py-3 px-4 font-bold text-[#161c22] dark:text-white">Lawful Basis</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#edf1f7] dark:divide-slate-800">
                {LAWFUL_BASIS_ROWS.map((row) => (
                  <tr key={row.activity}>
                    <td className="py-3 px-4 font-semibold text-[#161c22] dark:text-white align-top">
                      {row.activity}
                    </td>
                    <td className="py-3 px-4 text-[#4c5866] dark:text-slate-300 align-top">
                      {row.basis}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            We rely on the lawful bases outlined above, consent, contractual necessity, legal obligation, vital interests, public interest, and legitimate interests depending on the specific nature and context of the processing activity. Where we rely on consent, you may withdraw it at any time by contacting us using the details provided in Part 18 of this Policy, without affecting the lawfulness of processing carried out before such withdrawal.
          </p>
        </div>

        {/* PART 5 */}
        <div className="flex flex-col gap-3 pt-4 border-t border-[#edf1f7] dark:border-slate-800">
          <h3 className="text-xl font-bold text-[#161c22] dark:text-white">
            PART 5: WHAT PERSONAL DATA WE COLLECT
          </h3>
          <p>In the course of providing our microfinance services, we collect the following categories of personal data:</p>
          <p><strong>a. Identity and KYC Data:</strong> full name, date of birth, gender, photograph, Bank Verification Number (BVN), National Identification Number (NIN), and other government-issued identification details required for customer verification.</p>
          <p><strong>b. Contact Data:</strong> residential address, email address, telephone number, and any alternative contact details you provide.</p>
          <p><strong>c. Financial Data:</strong> bank account details, transaction history, loan records, repayment schedules, income information, and credit bureau reports obtained with your consent or as permitted by law.</p>
          <p><strong>d. Device and Usage Data:</strong> device type, operating system, unique device identifiers, IP address, browser type, session duration, and details of how you interact with our mobile application.</p>
          <p><strong>e. Location Data:</strong> approximate geographic location derived from your device when you use our mobile application, collected to support location-relevant services and comply with regulatory requirements.</p>
          <p><strong>f. Conversational AI Data:</strong> text instructions, prompt content, and, if you use voice input, audio recordings you provide to our in-app AI assistant when initiating transactions, querying your balance, or interacting with the Services. To generate responses and act on your instructions, this data, together with the account and transaction details needed to complete your requests (such as wallet balances, transaction status, or beneficiary details you provide), is transmitted to and processed by our third-party AI service provider, OpenAI, Inc. Such processing occurs only where you have given your consent through our in-app AI privacy disclosure, which you may decline or withdraw at any time; declining disables the AI assistant. Conversational inputs are encrypted in transit and at rest. Conversational data is not used to train third-party AI models, and our AI provider is contractually prohibited from using it for that purpose. We retain conversational data for a period not exceeding twenty four (24) months from the date of the interaction, after which it is anonymised or deleted.</p>
          <p><strong>g. Biometric Authentication Data:</strong> where you enable biometric login (such as fingerprint or facial recognition) on your device, the biometric authentication is processed locally on your device using your device&apos;s native security framework (such as Apple FaceID/TouchID or Android BiometricPrompt). Axoora does not collect, transmit, store, or have access to your biometric data. We receive only a confirmation of successful or unsuccessful authentication from your device.</p>
        </div>

        {/* PART 6 */}
        <div className="flex flex-col gap-3 pt-4 border-t border-[#edf1f7] dark:border-slate-800">
          <h3 className="text-xl font-bold text-[#161c22] dark:text-white">PART 6: HOW WE USE YOUR DATA</h3>
          <p>We process your personal data for the following purposes:</p>
          <p><strong>a. Delivering microfinance services:</strong> opening and maintaining your account, processing savings deposits, disbursing and servicing micro-loans, and facilitating digital payment transactions.</p>
          <p><strong>b. KYC and customer due diligence:</strong> verifying your identity and conducting background checks to satisfy regulatory requirements under the CBN and the Money Laundering (Prevention and Prohibition) Act 2022.</p>
          <p><strong>c. Credit assessment:</strong> evaluating your creditworthiness by analysing financial data, transaction patterns, and, where applicable, credit bureau information, to make responsible lending decisions.</p>
          <p><strong>d. Transaction processing:</strong> executing, recording, and reconciling financial transactions on your account in a timely and accurate manner.</p>
          <p><strong>e. Fraud prevention and security:</strong> monitoring account activity to detect, prevent, and investigate unauthorised transactions, fraud, and other financial crimes.</p>
          <p><strong>f. Regulatory reporting:</strong> submitting mandatory reports and returns to the CBN, the Nigerian Financial Intelligence Unit (NFIU), the Nigeria Deposit Insurance Corporation (NDIC), and other competent authorities as required by law.</p>
          <p><strong>g. Service improvement:</strong> analysing aggregated and anonymised usage patterns to enhance the functionality, performance, and user experience of our mobile application and services.</p>
          <p><strong>h. Communication:</strong> sending you service-related notifications, account alerts, and, where you have consented, promotional materials about our products and offerings.</p>
          <p><strong>i. AI assistant operation:</strong> processing your text or voice instructions through our conversational AI assistant, which is powered by our third-party AI provider (OpenAI, Inc.), to execute financial actions on your behalf. This is carried out only with your consent, which you grant in advance through our in-app AI privacy disclosure and may withdraw at any time from the privacy settings in the App. We also use anonymised interaction data to improve the accuracy and reliability of the assistant.</p>
          <p><strong>j. Pay Circles facilitation:</strong> where you participate in group savings or contribution circles through the App, processing your name, contribution amounts, and payment schedule to facilitate the operation of the circle. Your name and contribution status may be visible to other members of the same Pay Circle as necessary for the functioning of the group arrangement.</p>
        </div>

        {/* PART 7 */}
        <div className="flex flex-col gap-3 pt-4 border-t border-[#edf1f7] dark:border-slate-800">
          <h3 className="text-xl font-bold text-[#161c22] dark:text-white">PART 7: DATA SHARING</h3>
          <p>We may share your personal data with the following categories of recipients, solely to the extent necessary for the purposes outlined in this Policy or as required by law:</p>
          <p><strong>a. Rubies Microfinance Bank Limited (our MFB Partner)</strong> which holds the requisite CBN licence under which microfinance services are provided to you, and which requires access to your data to fulfil its regulatory, operational, and reporting obligations as a licensed deposit-taking institution.</p>
          <p><strong>b. Payment processors and financial infrastructure providers</strong> including payment gateway operators and switching companies that facilitate the execution and settlement of your transactions.</p>
          <p><strong>c. Credit bureaux</strong> licensed credit reporting agencies to whom we report credit information and from whom we obtain credit reports, in accordance with CBN guidelines and with your consent where required.</p>
          <p><strong>d. Regulatory and supervisory authorities</strong> including the CBN, the NFIU, the Nigeria Deposit Insurance Corporation (NDIC), and any other competent authority to whom disclosure is required or permitted by law.</p>
          <p><strong>e. Identity verification providers,</strong> third-party services that assist us in verifying your identity through BVN validation, NIN verification, or other government-backed identity databases during the customer onboarding process.</p>
          <p><strong>f. Telecommunications and eSIM providers:</strong> where you purchase international eSIM data plans through the App, limited personal data (such as your name and device identifier) may be shared with third-party carrier networks for the purpose of activating and provisioning your eSIM plan. Such sharing may involve a cross-border transfer of personal data, which is conducted in accordance with Part 12 of this Policy.</p>
          <p><strong>g. Professional advisers</strong> including legal counsel, auditors, and consultants who provide services to Axoora and are bound by professional duties of confidentiality.</p>
          <p><strong>h. Third-party AI service provider (OpenAI, Inc.):</strong> where you have consented to the use of the AI assistant, your conversational prompts, any voice audio, and the account or transaction details needed to complete your requests are shared with OpenAI, Inc., solely to power the assistant&apos;s responses and fulfil your instructions. Sharing is limited to what is necessary, is encrypted in transit, and is governed by OpenAI&apos;s data-processing terms, which impose confidentiality and security obligations that provide a level of protection comparable to ours. OpenAI is prohibited from using this data to train or improve its own models. You may withdraw your consent at any time from the privacy settings in the App.</p>
        </div>

        {/* PART 8 */}
        <div className="flex flex-col gap-3 pt-4 border-t border-[#edf1f7] dark:border-slate-800">
          <h3 className="text-xl font-bold text-[#161c22] dark:text-white">PART 8: YOUR RIGHTS</h3>
          <p>The NDPA grants you a number of rights in relation to your personal data. We have established internal procedures to ensure that requests to exercise these rights are handled without undue delay. You may exercise any of the following rights by contacting our Data Protection Officer using the details set out in Part 13 of this Policy:</p>
          <p><strong>a. Right of Access:</strong> You are entitled to request confirmation as to whether we process your personal data and, where we do, to obtain a copy of such data together with information about the purposes of processing, the categories of data concerned, and any recipients to whom the data has been disclosed.</p>
          <p><strong>b. Right to Rectification:</strong> Where your personal data held by us is inaccurate or incomplete, you have the right to request that we correct or supplement it without undue delay.</p>
          <p><strong>c. Right to Erasure:</strong> You may request that we delete your personal data where it is no longer necessary for the purpose for which it was collected, where you withdraw your consent, or where no overriding legal ground for continued processing exists. Please note that certain data may be retained where required by law.</p>
          <p><strong>d. Right to Restriction of Processing:</strong> You may ask us to restrict the processing of your personal data in certain circumstances, for example while we verify the accuracy of data you have contested.</p>
          <p><strong>e. Right to Object:</strong> You may object to the processing of your personal data where it is carried out on the basis of our legitimate interests or for direct marketing purposes. Upon receipt of such objection, we will cease the relevant processing unless we demonstrate compelling legitimate grounds.</p>
          <p><strong>f. Right to Data Portability:</strong> You have the right to receive your personal data in a structured, commonly used, and machine-readable format and to request that we transmit it directly to another data controller where technically feasible.</p>
          <p><strong>g. Right Relating to Automated Decision-Making:</strong> Where we make decisions about you based solely on automated processing, including profiling, which produce legal effects or similarly significant effects, you have the right to be informed, to obtain an explanation of the decision, and to challenge or request human review of the outcome.</p>
          <p><strong>h. Right to Withdraw Consent:</strong> Where processing is based on your consent, you may withdraw that consent at any time. Withdrawal does not affect the lawfulness of processing carried out prior to the withdrawal.</p>
          <p><strong>i. Right to Lodge a Complaint:</strong> If you believe that your data protection rights have been infringed, you have the right to lodge a complaint with the NDPC. Contact details for the NDPC are available on its official website.</p>
          <p>We will respond to any rights request within a reasonable timeframe and in any event within the period prescribed by the NDPA. Where a request is complex or numerous requests are received, we will inform you of any extension and the reasons for it.</p>
        </div>

        {/* PART 9 */}
        <div className="flex flex-col gap-3 pt-4 border-t border-[#edf1f7] dark:border-slate-800">
          <h3 className="text-xl font-bold text-[#161c22] dark:text-white">PART 9: DATA SECURITY</h3>
          <p>In accordance with Section 39 of the NDPA, we implement appropriate technical and organisational measures to protect your personal data against unauthorised access, accidental loss, destruction, or alteration. Given our scale as an early-stage digital startup, we have adopted the following security measures:</p>
          <p><strong>a. Encryption:</strong> all personal data transmitted between your device and our servers is protected using industry-standard encryption protocols (TLS/SSL), and sensitive data at rest is encrypted within our databases.</p>
          <p><strong>b. Access Controls:</strong> access to personal data is restricted to authorised personnel on a strict need-to-know basis, enforced through role-based access controls and multi-factor authentication.</p>
          <p><strong>c. Secure Cloud Infrastructure:</strong> our systems are hosted on reputable cloud platforms that maintain internationally recognised security certifications, with regular vulnerability assessments and penetration testing conducted on our applications.</p>
          <p><strong>d. Staff Training and Awareness:</strong> all Axoora personnel receive mandatory data protection training upon joining and refresher training at least annually, covering the requirements of the NDPA, secure data handling practices, and incident response procedures.</p>
          <p><strong>e. Continuous Improvement:</strong> we conduct periodic security reviews and penetration tests to identify and remediate vulnerabilities. While no system can guarantee absolute security, we are committed to continuously strengthening our safeguards to protect your personal data.</p>
        </div>

        {/* PART 10 */}
        <div className="flex flex-col gap-3 pt-4 border-t border-[#edf1f7] dark:border-slate-800">
          <h3 className="text-xl font-bold text-[#161c22] dark:text-white">
            PART 10: DATA BREACH NOTIFICATION
          </h3>
          <p>In the event of a Personal Data Breach, we will notify the Nigeria Data Protection Commission within seventy-two (72) hours of becoming aware of the breach, in accordance with the NDPA. The notification will include, to the extent available, the nature of the breach, the categories and approximate number of data subjects affected, the likely consequences, and the measures taken or proposed to address the breach.</p>
          <p>Where a Personal Data Breach is likely to result in a high risk to your rights and freedoms, we will communicate the breach to you without undue delay, providing clear information about what occurred and the steps you can take to protect yourself.</p>
          <p>We maintain a comprehensive internal register of all Personal Data Breaches, including the facts, effects, and remedial actions taken, regardless of whether the breach is notifiable. This register is made available to the NDPC upon request.</p>
        </div>

        {/* PART 11 */}
        <div className="flex flex-col gap-3 pt-4 border-t border-[#edf1f7] dark:border-slate-800">
          <h3 className="text-xl font-bold text-[#161c22] dark:text-white">
            PART 11: DATA RETENTION AND DELETION
          </h3>
          <p>We retain personal data only for as long as necessary. The following retention periods apply:</p>
          <p><strong>a. KYC and AML Records:</strong> a minimum of five (5) years from the date of the last transaction or the termination of the business relationship, as required by the Money Laundering (Prevention and Prohibition) Act 2022.</p>
          <p><strong>b. Financial and Tax Records:</strong> six (6) years from the end of the relevant financial year, in compliance with applicable tax and financial reporting obligations.</p>
          <p><strong>c. Other Operational Data:</strong> retained for the duration of your relationship with us and for a reasonable period thereafter, as necessary for legitimate business purposes such as audit, dispute resolution, or regulatory examination.</p>
          <p><strong>d.</strong> Upon expiry of the applicable retention period, and where no legal obligation or legitimate interest requires continued retention, personal data will be securely deleted, anonymised, or destroyed. Anonymised data that can no longer be linked to any identifiable individual may be retained indefinitely for analytical purposes.</p>
        </div>

        {/* PART 12 */}
        <div className="flex flex-col gap-3 pt-4 border-t border-[#edf1f7] dark:border-slate-800">
          <h3 className="text-xl font-bold text-[#161c22] dark:text-white">
            PART 12: CROSS-BORDER TRANSFERS
          </h3>
          <p>Your personal data is primarily stored and processed within the Federal Republic of Nigeria. We do not, as a matter of routine, transfer personal data outside Nigeria. However, in limited circumstances—for example, where a cloud service provider or technical partner hosts infrastructure outside Nigeria, or where personal data is shared with international eSIM carrier networks for the activation of travel data plans purchased through the App—a transfer may occur. Similarly, where you have consented to the use of the AI assistant, your conversational data may be processed by our third-party AI provider (OpenAI, Inc.) on servers located outside Nigeria. In such cases, we ensure that any cross-border transfer is conducted in accordance with the NDPA.</p>
          <p>Before transferring personal data to any country outside Nigeria, we verify that the recipient jurisdiction provides an adequate level of data protection as determined by the NDPC, or that an alternative safeguard recognised by the NDPA applies such as your explicit consent, the necessity of the transfer for the performance of a contract, binding corporate rules, or standard contractual clauses approved by the NDPC. We conduct and document a transfer impact assessment for any such transfer.</p>
          <p>We will not transfer your personal data to any jurisdiction that does not offer adequate protection unless one of the lawful bases for transfer under the NDPA is satisfied. Details of any cross-border transfers are recorded in our Data Processing Register.</p>
        </div>

        {/* PART 13 */}
        <div className="flex flex-col gap-3 pt-4 border-t border-[#edf1f7] dark:border-slate-800">
          <h3 className="text-xl font-bold text-[#161c22] dark:text-white">
            PART 13: DATA PROTECTION OFFICER
          </h3>
          <p>In compliance with Section 32 of the NDPA, Axoora has designated a Data Protection Officer (DPO) responsible for overseeing this Policy, monitoring compliance, serving as the point of contact for the NDPC, advising on data protection impact assessments, and handling data subject rights requests.</p>
          <div className="p-4 rounded-2xl bg-[#f7f9fb] dark:bg-slate-800/60 border border-[#dde3ea] dark:border-slate-700 text-sm flex flex-wrap gap-6">
            <span><strong className="text-[#161c22] dark:text-white">Email:</strong> <a href="mailto:support@axoora.ai" className="text-[#0976da] underline">support@axoora.ai</a></span>
            <span><strong className="text-[#161c22] dark:text-white">Phone:</strong> +2348138076729</span>
          </div>
        </div>

        {/* PART 14 */}
        <div className="flex flex-col gap-3 pt-4 border-t border-[#edf1f7] dark:border-slate-800">
          <h3 className="text-xl font-bold text-[#161c22] dark:text-white">
            PART 14: COOKIES AND TRACKING
          </h3>
          <p>Our mobile application may use analytics tools to collect anonymised usage data for improving performance and user experience. We do not deploy extensive cookie-based tracking. Where tracking technology is used, we will inform you and obtain consent in accordance with the NDPA before activation. You may manage analytics preferences through the settings within our mobile application.</p>
        </div>

        {/* PART 15 */}
        <div className="flex flex-col gap-3 pt-4 border-t border-[#edf1f7] dark:border-slate-800">
          <h3 className="text-xl font-bold text-[#161c22] dark:text-white">
            PART 15: THIRD-PARTY LINKS
          </h3>
          <p>Our mobile application or communications may contain links to websites, platforms, or services operated by third parties. We do not control these external resources and are not responsible for their data protection practices. We encourage you to review the privacy policies of any third-party service before providing your personal data to them.</p>
        </div>

        {/* PART 16 */}
        <div className="flex flex-col gap-3 pt-4 border-t border-[#edf1f7] dark:border-slate-800">
          <h3 className="text-xl font-bold text-[#161c22] dark:text-white">
            PART 16: CHILDREN&apos;S DATA
          </h3>
          <p>Our services are not directed at children under the age of thirteen (13). In accordance with the NDPA, we do not knowingly collect or process personal data from children under thirteen without the verifiable consent of a parent or legal guardian. Where we become aware that we have collected data from a child without appropriate parental consent, we will take immediate steps to delete such data. If you believe that a child under thirteen has provided us with personal data, please contact our DPO immediately.</p>
        </div>

        {/* PART 17 */}
        <div className="flex flex-col gap-3 pt-4 border-t border-[#edf1f7] dark:border-slate-800">
          <h3 className="text-xl font-bold text-[#161c22] dark:text-white">
            PART 17: UPDATES TO THIS POLICY
          </h3>
          <p>We may revise this Policy from time to time. Where material changes are made, we will notify you through a prominent notice within our mobile application, by email, or by other reasonable means, at least fourteen (14) days before the changes take effect. Your continued use of our services after notification constitutes acceptance of the revised Policy.</p>
        </div>

        {/* PART 18 */}
        <div className="flex flex-col gap-3 pt-4 border-t border-[#edf1f7] dark:border-slate-800">
          <h3 className="text-xl font-bold text-[#161c22] dark:text-white">
            PART 18: CONTACT AND COMPLAINTS
          </h3>
          <p>If you have any questions, concerns, or requests regarding this Policy or the way we handle your personal data, please contact us at:</p>
          <div className="p-5 rounded-2xl bg-[#f7f9fb] dark:bg-slate-800/60 border border-[#dde3ea] dark:border-slate-700 text-sm flex flex-col gap-1.5">
            <p><strong className="text-[#161c22] dark:text-white">Address:</strong> Suite 08 Block C, Cappador Mall, 85 Aguiyi Ironsi Street Maitama, Abuja</p>
            <p><strong className="text-[#161c22] dark:text-white">Email:</strong> <a href="mailto:support@axoora.ai" className="text-[#0976da] underline">support@axoora.ai</a></p>
            <p><strong className="text-[#161c22] dark:text-white">Phone:</strong> +2348138076729</p>
          </div>
          <p>
            If you are not satisfied with our response, you have the right to lodge a complaint with the NDPC. Information about how to file a complaint is available at{' '}
            <a href="https://ndpc.gov.ng" target="_blank" rel="noopener noreferrer" className="text-[#0976da] underline">
              https://ndpc.gov.ng
            </a>.
          </p>
        </div>
      </div>
    </div>
  );
};
