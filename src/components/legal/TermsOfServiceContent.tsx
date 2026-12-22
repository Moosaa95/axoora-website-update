'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, ArrowRight } from 'lucide-react';

interface TermsOfServiceContentProps {
  onSwitchToPrivacy?: () => void;
}

const DEFINITIONS: Array<{ term: string; definition: string }> = [
  {
    term: '“Account”',
    definition:
      'means any savings account, current account, or other account variant maintained by you on the Platform through our MFB Partner, to which credits, debits, and charges are applied.',
  },
  {
    term: '“App”',
    definition:
      'means the Axoora mobile application, available for download on compatible mobile devices, through which you access and use the Services.',
  },
  {
    term: '“BVN”',
    definition:
      'means Bank Verification Number, the unique biometric identification number assigned to individuals by a CBN-approved financial institution under the national bank verification scheme.',
  },
  {
    term: '“CBN”',
    definition:
      'means the Central Bank of Nigeria, established pursuant to the Central Bank of Nigeria Act 2007, being the principal regulator of banks and other financial institutions in Nigeria.',
  },
  {
    term: '“Credit Bureau”',
    definition:
      'means any credit reference bureau duly licensed under the laws of the Federal Republic of Nigeria to collect, store, and facilitate the sharing of customer credit information.',
  },
  {
    term: '“Customer” or “you” or “your”',
    definition:
      'means any individual who has registered for an Account and agreed to these Terms.',
  },
  {
    term: '“Fees”',
    definition:
      'means all charges, commissions, interest, and other amounts payable by you in connection with the use of the Services, as published on the App or otherwise communicated to you.',
  },
  {
    term: '“KYC”',
    definition:
      'means Know Your Customer, being the regulatory process by which we verify your identity and assess the suitability of a customer relationship in accordance with CBN regulations and applicable anti-money laundering laws.',
  },
  {
    term: '“Loan”',
    definition:
      'means any credit facility, advance, or lending product made available to you through the Services, including the principal amount together with all interest, fees, and charges payable thereon.',
  },
  {
    term: '“MFB”',
    definition:
      'means Microfinance Bank, being a financial institution licensed by the CBN under the applicable regulatory framework to provide microfinance banking services, including deposit-taking and microlending.',
  },
  {
    term: '“NDIC”',
    definition:
      'means the Nigeria Deposit Insurance Corporation, established under the Nigeria Deposit Insurance Corporation Act 2023, responsible for insuring deposits of licensed financial institutions.',
  },
  {
    term: '“NIN”',
    definition:
      'means National Identification Number, the unique number assigned to every enrolled individual by the National Identity Management Commission (NIMC).',
  },
  {
    term: '“OTP”',
    definition:
      'means One-Time Password, a temporary and unique code generated for the purpose of authenticating a single transaction or login session.',
  },
  {
    term: '“PIN”',
    definition:
      'means Personal Identification Number, the confidential numeric code selected by or assigned to you for authenticating transactions and accessing the Services.',
  },
  {
    term: '“Platform”',
    definition:
      'means the App and any associated website, portal, or digital channel through which we make the Services available to you.',
  },
  {
    term: '“Services”',
    definition:
      'means all financial products and services offered by Axoora through the Platform, including but not limited to account opening and management, deposits, savings, transfers, bill payments, airtime purchases, loan facilities, and any other products or features introduced from time to time.',
  },
  {
    term: '“Transaction”',
    definition:
      'means any operation initiated by you or on your behalf through the Platform that results in a debit, credit, transfer, payment, or any other movement of funds to or from your Account.',
  },
  {
    term: '“We”, “us”, or “our”',
    definition:
      'means Axoora Financial Technologies Limited and, where the context permits, includes our MFB Partner, subsidiaries, affiliates, agents, and authorised representatives acting on our behalf.',
  },
];

export const TermsOfServiceContent: React.FC<TermsOfServiceContentProps> = ({
  onSwitchToPrivacy,
}) => {
  return (
    <div className="flex flex-col gap-8 text-[15px] leading-[1.7] text-[#4c5866] dark:text-slate-300">
      {/* Header & Summary Card */}
      <div className="bg-white dark:bg-slate-900 border border-[#dde3ea] dark:border-slate-800 rounded-[24px] p-6 sm:p-10 shadow-xs flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#edf1f7] dark:border-slate-800">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#0976da] block">
              Legal · Terms of Service
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161c22] dark:text-white mt-1">
              Terms of Service &amp; Customer Agreement
            </h2>
            <p className="text-sm text-[#4c5866] dark:text-slate-400 mt-1">
              Last Updated: June 3, 2026. Governing rules for using the AXOORA AI Application and conversational platform.
            </p>
          </div>
          {onSwitchToPrivacy ? (
            <button
              type="button"
              onClick={onSwitchToPrivacy}
              className="px-4 py-2.5 rounded-xl bg-[#ebf5ff] hover:bg-[#d6ebff] text-[#043e97] font-bold text-xs inline-flex items-center gap-1.5 shrink-0 cursor-pointer transition"
            >
              <span>View Privacy Policy</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <Link
              href="/privacy"
              className="px-4 py-2.5 rounded-xl bg-[#ebf5ff] hover:bg-[#d6ebff] text-[#043e97] font-bold text-xs inline-flex items-center gap-1.5 shrink-0 transition"
            >
              <span>View Privacy Policy</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>

        {/* Key Terms Summary */}
        <div className="bg-[#f7f9fb] dark:bg-slate-800/60 border border-[#dde3ea] dark:border-slate-700 rounded-2xl p-5 sm:p-6">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#043e97] dark:text-[#53a8f5] mb-3">
            <ShieldCheck className="w-4 h-4" />
            <span>Key Terms Summary</span>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
            <li>
              <strong className="text-[#161c22] dark:text-white">Eligibility:</strong> Must be 18+ years, Nigerian citizen or lawful resident.
            </li>
            <li>
              <strong className="text-[#161c22] dark:text-white">KYC Tiers:</strong> Tiered accounts (1–3) with different limits per CBN regulations.
            </li>
            <li>
              <strong className="text-[#161c22] dark:text-white">Banking Partner:</strong> Services provided via CBN-licensed Rubies MFB, NDIC insured.
            </li>
            <li>
              <strong className="text-[#161c22] dark:text-white">Deposit Insurance:</strong> Deposits insured up to ₦200,000 by NDIC.
            </li>
            <li className="md:col-span-2">
              <strong className="text-[#161c22] dark:text-white">Fees:</strong> All fees transparently displayed before transactions.
            </li>
          </ul>
        </div>

        {/* 1. Introduction */}
        <div className="flex flex-col gap-4">
          <h3 className="text-xl font-bold text-[#161c22] dark:text-white">
            1. Introduction &amp; Acceptance
          </h3>
          <p>
            Welcome to Axoora! Please read these Terms of Service and Customer Agreement carefully before using our services.
          </p>
          <p>
            Axoora is a digital financial services company incorporated under the laws of the Federal Republic of Nigeria. Axoora delivers microfinance banking services to customers through a strategic partnership with Rubies Microfinance Bank Limited, a Microfinance Bank duly licensed by the Central Bank of Nigeria (“CBN”) and insured by the Nigeria Deposit Insurance Corporation (“Rubies MFB” or our “MFB Partner”). All deposit-taking, lending, and regulated banking activities described in these Terms are conducted through or in conjunction with Rubies MFB, which holds the requisite licences under the Banks and Other Financial Institutions Act (BOFIA) and applicable CBN regulations. By creating an account on the App, you also agree to comply with the account opening terms, clearing procedures, and regulatory guidelines applicable to Rubies MFB.
          </p>
          <p>
            These Terms constitute a legally binding agreement between you and Axoora governing your access to and use of the App and all financial products and services made available through the App (collectively, the “Services”). By downloading the App, registering for an account, or using any of the Services, you confirm that you have read, understood, and agree to be bound by these Terms in their entirety. If you do not agree to any provision of these Terms, you must not register for an account or use the Services and must immediately discontinue any use of the App.
          </p>
          <p>
            In addition to these Terms, your use of the Services is also governed by our Privacy Policy, our Anti-Money Laundering and Combating the Financing of Terrorism (“AML/CFT”) Policy, and any other supplementary policies or guidelines that we may publish from time to time (collectively, the “Related Policies”). The Related Policies are incorporated into these Terms by reference, and by accepting these Terms, you also agree to comply with the Related Policies. In the event of any conflict between these Terms and any Related Policy, these Terms shall prevail to the extent of such conflict unless the Related Policy expressly states otherwise.
          </p>
          <p>
            We may revise these Terms and the Related Policies from time to time. Where revisions are material, we will provide you with at least twenty-one (21) days&apos; prior notice through the App, by email, or by SMS before such changes take effect. Your continued use of the Services after any revised Terms become effective constitutes your acceptance of, and agreement to be bound by, the revised Terms. If you do not agree to any revised Terms, you must cease using the Services and close your account in accordance with Section 19 of these Terms.
          </p>
          <p className="font-semibold text-[#161c22] dark:text-white">
            These Terms are effective as of 1 June 2026 and supersede all prior terms of use, customer agreements, or similar documents governing the Services.
          </p>
        </div>

        {/* 2. Definitions */}
        <div className="flex flex-col gap-4 pt-4 border-t border-[#edf1f7] dark:border-slate-800">
          <h3 className="text-xl font-bold text-[#161c22] dark:text-white">2. Definitions</h3>
          <p>
            In these Terms, unless the context requires otherwise, the following words and expressions shall have the meanings set out below:
          </p>
          <div className="overflow-x-auto border border-[#dde3ea] dark:border-slate-800 rounded-2xl">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#f7f9fb] dark:bg-slate-800/80 border-b border-[#dde3ea] dark:border-slate-700">
                  <th className="py-3 px-4 font-bold text-[#161c22] dark:text-white w-1/4">Term</th>
                  <th className="py-3 px-4 font-bold text-[#161c22] dark:text-white">Definition</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#edf1f7] dark:divide-slate-800">
                {DEFINITIONS.map((row) => (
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

        {/* 3. Eligibility */}
        <div className="flex flex-col gap-3 pt-4 border-t border-[#edf1f7] dark:border-slate-800">
          <h3 className="text-xl font-bold text-[#161c22] dark:text-white">3. Eligibility</h3>
          <p>
            <strong>3.1.</strong> To be eligible to register for an Account and use the Services, you must satisfy all of the following requirements: (a) you must be at least eighteen (18) years of age; (b) you must be a citizen of the Federal Republic of Nigeria or a person lawfully resident in Nigeria; (c) you must possess the legal capacity to enter into a binding agreement under Nigerian law; and (d) you must not be a person designated on any sanctions list maintained by the United Nations, the United States Office of Foreign Assets Control (OFAC), the European Union, or any other relevant authority, nor a person otherwise prohibited from accessing financial services under Nigerian law.
          </p>
          <p>
            <strong>3.2.</strong> By registering for an Account, you represent and warrant that you satisfy each of the eligibility requirements set out in Section 3.1 above. We reserve the right to request evidence of your age, nationality, residency status, or legal capacity at any time, and to refuse or terminate your Account if any eligibility requirement ceases to be met.
          </p>
          <p>
            <strong>3.3.</strong> You acknowledge that the Services are intended solely for personal, non-commercial use unless you have been specifically authorised by us for business or commercial use. Business accounts may be subject to additional terms and conditions.
          </p>
        </div>

        {/* 4. Account Opening and KYC */}
        <div className="flex flex-col gap-3 pt-4 border-t border-[#edf1f7] dark:border-slate-800">
          <h3 className="text-xl font-bold text-[#161c22] dark:text-white">
            4. Account Opening and KYC
          </h3>
          <p>
            <strong>4.1.</strong> To access the Services, you must register for an Account by providing accurate and complete registration information as requested on the App. We adopt the tiered KYC framework prescribed by the CBN, which classifies customer accounts into three tiers based on the level of identification and documentation provided.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-1">
            <div className="p-4 rounded-2xl bg-[#f7f9fb] dark:bg-slate-800/60 border border-[#dde3ea] dark:border-slate-700 text-sm">
              <strong className="text-[#161c22] dark:text-white block mb-1">Tier 1 Account</strong>
              A Tier 1 Account requires, at minimum, a valid phone number and your Bank Verification Number (BVN). Tier 1 Accounts are subject to the transaction and balance limits prescribed by the CBN for this category. Tier 1 Accounts may have limited access to certain Services.
            </div>
            <div className="p-4 rounded-2xl bg-[#f7f9fb] dark:bg-slate-800/60 border border-[#dde3ea] dark:border-slate-700 text-sm">
              <strong className="text-[#161c22] dark:text-white block mb-1">Tier 2 Account</strong>
              To upgrade to a Tier 2 Account, you must provide, in addition to the Tier 1 requirements: a valid government-issued photo identification document (such as a national identity card, international passport, permanent voter&apos;s card, or driver&apos;s licence) and proof of your current residential address. Tier 2 Accounts enjoy higher transaction and balance limits as prescribed by the CBN.
            </div>
            <div className="p-4 rounded-2xl bg-[#f7f9fb] dark:bg-slate-800/60 border border-[#dde3ea] dark:border-slate-700 text-sm">
              <strong className="text-[#161c22] dark:text-white block mb-1">Tier 3 Account</strong>
              To upgrade to a Tier 3 Account, you must provide full documentation as required by the CBN, which may include your NIN, a recent utility bill or bank statement (dated within three months), a recent passport photograph, and any other documentation we may reasonably request. Tier 3 Accounts have the highest transaction and balance limits permitted under CBN regulations.
            </div>
          </div>
          <p>
            <strong>4.2.</strong> Transaction limits applicable to each tier shall be displayed within the App and may be varied from time to time in accordance with CBN directives. Where a deposit exceeding your tier limit is received into your Account, we may notify you to upgrade your Account to the appropriate tier within seven (7) days, failing which we reserve the right to place restrictions on your Account until the required upgrade is completed.
          </p>
          <p>
            <strong>4.3.</strong> We reserve the absolute discretion to approve or reject your Account application without being obliged to provide reasons for any such refusal. We may also require you to provide additional information or documentation at any time during the lifetime of your Account to satisfy our ongoing KYC, regulatory compliance, or internal risk management obligations.
          </p>
          <p>
            <strong>4.4.</strong> You warrant that all information and documentation provided by you during registration and at any subsequent time is true, accurate, complete, and not misleading. You undertake to promptly update your information on the App whenever any change occurs. Any failure to provide accurate information or to update your details may result in suspension or closure of your Account.
          </p>
          <p>
            <strong>4.5.</strong> You authorise us and our MFB Partner to verify any information you provide against records held by third-party identity verification service providers, government databases (including the National Identity Management Commission and the Nigeria Inter-Bank Settlement System), credit bureaux, and any other authorised sources. You consent to such third parties disclosing your information to us for this purpose.
          </p>
        </div>

        {/* 5. Your Account */}
        <div className="flex flex-col gap-3 pt-4 border-t border-[#edf1f7] dark:border-slate-800">
          <h3 className="text-xl font-bold text-[#161c22] dark:text-white">5. Your Account</h3>
          <p><strong>5.1.</strong> Upon successful registration and KYC verification, you will be assigned a unique bank account number through our MFB Partner. Your Account will be denominated in Nigerian Naira (NGN). All transactions on the Platform are conducted exclusively in Naira.</p>
          <p><strong>5.2.</strong> Depending on the products available at the time and your eligibility, you may maintain one or more account types, including savings accounts and current accounts. The features, terms, and interest rates (if any) applicable to each account type will be communicated to you through the App.</p>
          <p><strong>5.3.</strong> You are responsible for safeguarding all security credentials associated with your Account, including your PIN, password, biometric data, and any OTPs sent to your registered phone number or email address. You must not disclose your security credentials to any third party under any circumstances. We will never request your PIN, password, or OTP through unsolicited communications.</p>
          <p><strong>5.4.</strong> If you know, suspect, or have reason to believe that your Account has been compromised or that any unauthorised person has obtained access to your security credentials, you must notify us immediately and in any event within twenty-four (24) hours by contacting our customer support through the App, by email, or by telephone. Upon receipt of such notification, we will take reasonable steps to prevent further unauthorised access to your Account, which may include temporarily suspending your Account.</p>
          <p><strong>5.5.</strong> You shall be solely liable for all Transactions and activities conducted on your Account using your security credentials, whether or not authorised by you, except to the extent that such Transactions occur after you have notified us of a compromise in accordance with Section 5.4 and we have failed to take reasonable steps to prevent further unauthorised access.</p>
          <p><strong>5.6.</strong> Where you open a joint Account with another person, all parties to the joint Account must satisfy the eligibility and KYC requirements. Each holder of a joint Account shall be jointly and severally liable for all obligations arising in connection with the joint Account, including any debts, fees, or charges. We may demand repayment of any amount owed on the joint Account from any or all joint Account holders.</p>
        </div>

        {/* 6. Transactions */}
        <div className="flex flex-col gap-3 pt-4 border-t border-[#edf1f7] dark:border-slate-800">
          <h3 className="text-xl font-bold text-[#161c22] dark:text-white">6. Transactions</h3>
          <p><strong>6.1.</strong> You may fund your Account by bank transfer from any Nigerian bank account, by debit or credit card, or through such other funding methods as we may make available from time to time. Your Account will be credited once the deposit has been cleared and confirmed.</p>
          <p><strong>6.2.</strong> You may transfer funds from your Account to other accounts on the Platform and to any bank account held with a Nigerian financial institution. Transfers may also be made for bill payments, airtime top-ups, and other payment services as may be available on the App.</p>
          <p><strong>6.3.</strong> All Transactions are subject to daily and per-transaction limits as prescribed by the CBN for your Account tier. You may not initiate, and we may decline, any Transaction that would exceed the applicable limits. We may, acting reasonably and in accordance with CBN regulations, vary the applicable limits at any time, and we will notify you of any such variation through the App.</p>
          <p><strong>6.4.</strong> We will provide you with an electronic receipt or confirmation for each Transaction effected from your Account. Receipts may be delivered via the App, SMS, email, or any other available channel. You should retain Transaction receipts for your records.</p>
          <p><strong>6.5.</strong> A Transaction that has been completed and confirmed is final and irrevocable. We shall not be obliged to reverse or cancel a completed Transaction except where required by applicable law, regulation, or a valid court order. In the event of an incorrect or misdirected payment, we will take reasonable measures to assist you in tracing and recovering such payment, but we do not guarantee recovery.</p>
          <p><strong>6.6.</strong> We reserve the right to refuse, delay, or reverse any Transaction in any of the following circumstances: (a) you have insufficient funds in your Account to cover the Transaction and any applicable Fees; (b) we reasonably suspect that the Transaction is fraudulent, unauthorised, or connected with money laundering, terrorism financing, or any other criminal activity; (c) your instructions are unclear, incomplete, or inconsistent; (d) the Transaction would cause you to exceed applicable limits; (e) we are required by law, regulation, or court order to withhold or block the Transaction; or (f) there is a system error, technical failure, or force majeure event affecting our ability to process the Transaction.</p>
        </div>

        {/* 7. Deposits and Savings */}
        <div className="flex flex-col gap-3 pt-4 border-t border-[#edf1f7] dark:border-slate-800">
          <h3 className="text-xl font-bold text-[#161c22] dark:text-white">7. Deposits and Savings</h3>
          <p><strong>7.1.</strong> Through our MFB Partner, we accept deposits of various types, including savings deposits, time deposits, target savings, and demand deposits from individuals and groups, in accordance with applicable CBN regulations. Public sector deposits are not accepted.</p>
          <p><strong>7.2.</strong> Your Account may earn interest on eligible deposit balances at such rates as we may determine and communicate to you through the App from time to time. Interest rates are variable and may be adjusted at our discretion, subject to applicable CBN guidelines. We will notify you of any changes to applicable interest rates through the App.</p>
          <p><strong>7.3.</strong> Your deposits held through our MFB Partner are insured by the Nigeria Deposit Insurance Corporation (NDIC) in accordance with the Nigeria Deposit Insurance Corporation Act 2023. In the event of a revocation of our MFB Partner&apos;s operating licence or an actual suspension of payment to depositors, you shall be entitled to receive from the NDIC a maximum insured amount of Two Hundred Thousand Naira (₦200,000) per depositor, as prescribed by Section 25(1)(b) of the NDIC Act 2023 for depositors of Microfinance Banks. The NDIC may, subject to approval of its Board, vary the maximum insured amount from time to time.</p>
          <p><strong>7.4.</strong> We do not guarantee any particular rate of return on your deposits, and interest rates may fluctuate in response to market conditions and regulatory directives. Deposits do not constitute investment products and should not be construed as such.</p>
        </div>

        {/* 8. Loans and Credit Facilities */}
        <div className="flex flex-col gap-3 pt-4 border-t border-[#edf1f7] dark:border-slate-800">
          <h3 className="text-xl font-bold text-[#161c22] dark:text-white">8. Loans and Credit Facilities</h3>
          <p><strong>8.1.</strong> Subject to your eligibility and creditworthiness, we may offer you Loan facilities through the App. Eligibility for a Loan is determined by our internal credit assessment criteria, which may take into account your Account history, transaction patterns, income information, credit bureau reports, and such other factors as we deem relevant.</p>
          <p><strong>8.2.</strong> To apply for a Loan, you must submit a Loan application through the App and provide such information and documentation as we may require. By submitting a Loan application, you expressly consent to us conducting a credit assessment, which shall include obtaining reports from one or more licensed Credit Bureaux. You authorise us to access, obtain, and use your credit information from any Credit Bureau for the purposes of assessing your Loan application and managing any Loan facility granted to you.</p>
          <p><strong>8.3.</strong> Where your Loan application is approved, the approved Loan amount will be disbursed into your Account. The specific terms of each Loan, including the principal amount, interest rate, Annual Percentage Rate (APR), repayment schedule, tenor, and all applicable Fees, will be clearly disclosed to you on the App before you accept the Loan, in compliance with the CBN Consumer Protection Regulations.</p>
          <p><strong>8.4.</strong> You shall repay each Loan in accordance with the repayment schedule agreed at the time of disbursement. Repayments may be made through direct debit from your Account, bank transfer, or such other repayment methods as we may make available. You authorise us to debit your Account automatically on each repayment due date for the amount of each instalment, including principal, interest, and any applicable Fees.</p>
          <p><strong>8.5.</strong> If you fail to make any repayment by the due date, you shall be in default. Late payment will attract a penalty fee as disclosed at the time of the Loan offer. We may also charge interest on any overdue amount at the rate specified in the Loan terms. Persistent default may result in: (a) reporting of your default to one or more Credit Bureaux, which may adversely affect your credit rating; (b) acceleration of the entire outstanding Loan balance, making all remaining instalments immediately due and payable; (c) engagement of authorised debt recovery agents to collect the outstanding amount; and (d) exercise of our right to set off the outstanding amount against any funds held in your Account or any other account you maintain with us or our MFB Partner.</p>
          <p><strong>8.6.</strong> In accordance with Section 4.3.6 of the CBN Consumer Protection Regulations, you are entitled to a cooling-off period of three (3) working days from the date you accept a Loan. During the cooling-off period, you may cancel the Loan by repaying the full principal amount disbursed together with any accrued interest for the period the funds were in your possession. No penalty shall be charged for cancellation during the cooling-off period.</p>
          <p><strong>8.7.</strong> You may request early repayment of any Loan before the scheduled maturity date. Early repayment terms, including any applicable early liquidation fees, will be disclosed at the time of the Loan offer. Early liquidation fees shall not apply to consumer and SME loans with variable interest rates, in accordance with the CBN Consumer Protection Regulations.</p>
          <p><strong>8.8.</strong> We reserve the right to decline any Loan application without being obliged to provide reasons. The availability and terms of Loan products may be changed, suspended, or discontinued at any time at our discretion.</p>
        </div>

        {/* 9. Fees and Charges */}
        <div className="flex flex-col gap-3 pt-4 border-t border-[#edf1f7] dark:border-slate-800">
          <h3 className="text-xl font-bold text-[#161c22] dark:text-white">9. Fees and Charges</h3>
          <p><strong>9.1.</strong> We may charge Fees for the use of certain Services. The types of Fees that may apply include, but are not limited to: transaction fees for transfers and payments; account maintenance fees; wallet creation fee, verification fee, Loan processing and origination fees; late payment and default fees; and such other fees as may be introduced from time to time.</p>
          <p><strong>9.2.</strong> All applicable Fees will be transparently displayed on the App before you complete a Transaction or accept a product. You will not be charged any hidden or undisclosed fees. A comprehensive schedule of all current Fees is available on the App and may be updated from time to time.</p>
          <p><strong>9.3.</strong> We reserve the right to introduce new Fees or vary existing Fees. We will provide you with at least twenty-one (21) days&apos; prior notice of any material changes to Fees through the App, email, or SMS. Your continued use of the Services after the effective date of such changes constitutes your acceptance of the revised Fees.</p>
          <p><strong>9.4.</strong> You authorise us to deduct all applicable Fees directly from your Account. Transaction fees charged by third-party payment processors, banks, or network providers are your responsibility and are separate from the Fees charged by us.</p>
        </div>

        {/* 10. Statements and Records */}
        <div className="flex flex-col gap-3 pt-4 border-t border-[#edf1f7] dark:border-slate-800">
          <h3 className="text-xl font-bold text-[#161c22] dark:text-white">10. Statements and Records</h3>
          <p><strong>10.1.</strong> You may access your transaction history and Account statements electronically through the App at any time. Your statement will show all Transactions carried out on your Account, including credits, debits, fees, and interest.</p>
          <p><strong>10.2.</strong> You are responsible for reviewing your Account statements and transaction history regularly. If you identify any discrepancy, error, or unauthorised Transaction, you must notify us in writing (through the App, email, or telephone) as soon as practicable and in any event within thirty (30) days of the date of the relevant statement or Transaction. Failure to report a discrepancy within this period shall constitute acceptance of the statement as accurate, save for manifest error.</p>
          <p><strong>10.3.</strong> Our records of your Transactions shall be prima facie evidence of the Transactions carried out on your Account for the period covered, unless the contrary is proved. We may, without prior notice, rectify any manifest error in your statement to reflect the accurate position of your Account.</p>
          <p><strong>10.4.</strong> You may request a paper or PDF copy of your Account statement for any period by contacting our customer support. We may charge a reasonable administrative fee for the provision of paper statements.</p>
        </div>

        {/* 11. Data Protection */}
        <div className="flex flex-col gap-3 pt-4 border-t border-[#edf1f7] dark:border-slate-800">
          <h3 className="text-xl font-bold text-[#161c22] dark:text-white">11. Data Protection</h3>
          <p><strong>11.1.</strong> The collection, processing, storage, and use of your personal data is governed by our Privacy Policy, which is incorporated into these Terms by reference. By accepting these Terms, you also agree to the terms of our Privacy Policy.</p>
          <p><strong>11.2.</strong> You consent to the collection, processing, and use of your personal data for the purposes of: (a) verifying your identity and conducting KYC checks; (b) complying with anti-money laundering and counter-terrorism financing obligations; (c) providing, maintaining, and improving the Services; (d) communicating with you regarding your Account, Transactions, and the Services; (e) conducting credit assessments and managing Loan facilities; (f) fulfilling our regulatory reporting obligations; and (g) such other purposes as are described in our Privacy Policy or as you may separately consent to.</p>
          <p><strong>11.3.</strong> We may share your personal data with: (a) our MFB Partner for the provision of regulated banking services; (b) regulatory authorities, including the CBN, the Nigerian Financial Intelligence Unit (NFIU), and the NDIC, as required by law; (c) licensed Credit Bureaux for credit reporting and assessment purposes; (d) third-party service providers engaged by us to deliver or support the Services, subject to appropriate confidentiality and data protection obligations; and (e) law enforcement agencies, courts, and other governmental bodies where required by law, regulation, or valid legal process.</p>
          <p><strong>11.4.</strong> We process your personal data in compliance with the Nigeria Data Protection Act 2023 and all applicable data protection regulations. You have the right to access, correct, and request deletion of your personal data, subject to our legal and regulatory retention obligations. For further details on your data protection rights, please refer to our Privacy Policy.</p>
          <p><strong>11.5.</strong> We will retain your personal data for the duration of your relationship with us and for such additional period as may be required by applicable laws and regulations for legal, regulatory, fraud prevention, and legitimate business purposes, including up to a minimum of five (5) years after the closure of your Account.</p>
        </div>

        {/* 12. AML/CFT */}
        <div className="flex flex-col gap-3 pt-4 border-t border-[#edf1f7] dark:border-slate-800">
          <h3 className="text-xl font-bold text-[#161c22] dark:text-white">
            12. Anti-Money Laundering and Counter-Terrorism Financing
          </h3>
          <p><strong>12.1.</strong> We are committed to full compliance with the Money Laundering (Prevention and Prohibition) Act 2022 (“MLPPA 2022”), the Terrorism (Prevention and Prohibition) Act 2022, the CBN AML/CFT Regulations, and all other applicable anti-money laundering and counter-terrorism financing laws and regulations in Nigeria.</p>
          <p><strong>12.2.</strong> We may at any time request information or documentation from you regarding your Transactions, the source of funds deposited into your Account, or the purpose of any Transaction. You are obliged to provide such information promptly and truthfully. Failure to provide requested information may result in the suspension or closure of your Account.</p>
          <p><strong>12.3.</strong> We reserve the right to suspend, restrict, or close your Account without prior notice if we reasonably suspect that your Account is being used for money laundering, terrorism financing, fraud, or any other unlawful activity, or if we are directed to do so by any regulatory authority, law enforcement agency, or court order. Any funds in a suspended Account will be held pending the outcome of any investigation or legal process.</p>
          <p><strong>12.4.</strong> We may be required by law to file suspicious transaction reports, currency transaction reports, and other regulatory reports with the Nigerian Financial Intelligence Unit (NFIU), the CBN, or other relevant authorities. We are not obliged to inform you when such reports are filed, and any such filing shall not give rise to any liability on our part.</p>
          <p><strong>12.5.</strong> You undertake that you will not use your Account or the Services for any illegal purpose, including money laundering, terrorism financing, tax evasion, fraud, or any activity prohibited under Nigerian law. Any breach of this undertaking constitutes a material breach of these Terms and may result in immediate termination of your Account and referral to the appropriate law enforcement authorities.</p>
        </div>

        {/* 13. Electronic Banking Services */}
        <div className="flex flex-col gap-3 pt-4 border-t border-[#edf1f7] dark:border-slate-800">
          <h3 className="text-xl font-bold text-[#161c22] dark:text-white">13. Electronic Banking Services</h3>
          <p><strong>13.1.</strong> The Services are delivered primarily through the App, which is available for download on compatible Android and iOS mobile devices. You are responsible for ensuring that your device meets the minimum technical requirements for the App and that you maintain a stable internet connection for the proper functioning of the Services.</p>
          <p><strong>13.2.</strong> By opening an Account, you consent to receiving electronic communications from us, including SMS alerts, email notifications, and push notifications, regarding your Account activity, Transactions, security alerts, product updates, and promotional offers. You acknowledge that these notifications are for your personal use only, and we shall not be liable for any loss arising from unauthorised access to notifications sent to your registered phone number or email address.</p>
          <p><strong>13.3.</strong> You are solely responsible for the security of the mobile device on which the App is installed. You must take reasonable precautions to protect your device from malware, viruses, unauthorised access, and physical theft. We shall not be liable for any loss or damage arising from the compromise of your device or security credentials due to your failure to maintain adequate security measures.</p>
          <p><strong>13.4.</strong> The App and the Services may be temporarily unavailable due to scheduled maintenance, system upgrades, or circumstances beyond our reasonable control, including telecommunications failures, power outages, and force majeure events. We will endeavour to provide advance notice of scheduled maintenance where practicable but do not guarantee uninterrupted access to the Services.</p>
        </div>

        {/* 14. Conversational AI Interface */}
        <div className="flex flex-col gap-3 pt-4 border-t border-[#edf1f7] dark:border-slate-800">
          <h3 className="text-xl font-bold text-[#161c22] dark:text-white">14. Conversational AI Interface</h3>
          <p><strong>14.1.</strong> The App includes a conversational artificial intelligence assistant that enables you to perform financial actions such as initiating transfers, making bill payments, querying your account balance, and managing your savings through natural language instructions via text or voice. The AI assistant is provided as a convenience feature to streamline your interaction with the Services.</p>
          <p><strong>14.2.</strong> You are solely responsible for reviewing and confirming all transaction details including recipient information, amounts, and descriptions, suggested or pre-populated by the AI assistant before providing your final authorisation via PIN, biometric authentication, or any other security credential. Once you authenticate a Transaction, it shall be treated as your instruction and processed in accordance with Section 6 of these Terms.</p>
          <p><strong>14.3.</strong> Any financial insights, budgeting suggestions, spending analysis, or recommendations generated by the AI assistant are provided for general informational purposes only and do not constitute professional financial, investment, tax, or legal advice. You should not rely on AI-generated insights as a substitute for professional advice tailored to your individual circumstances.</p>
          <p><strong>14.4.</strong> We continuously work to improve the accuracy and reliability of the AI assistant. However, natural language processing is inherently imperfect, and the AI assistant may occasionally misinterpret your instructions. We shall not be liable for any loss arising from an incorrectly parsed instruction where you have authorised the resulting Transaction without verifying the details.</p>
        </div>

        {/* 15. Pay Circles and Group Savings */}
        <div className="flex flex-col gap-3 pt-4 border-t border-[#edf1f7] dark:border-slate-800">
          <h3 className="text-xl font-bold text-[#161c22] dark:text-white">15. Pay Circles and Group Savings</h3>
          <p><strong>15.1.</strong> The App may offer a group savings and contribution feature known as “Pay Circles”, which enables you and other users to create shared wallets, set contribution schedules, and participate in rotating or collective savings arrangements (commonly known as Ajo or Esusu). Pay Circles are facilitated through the App and are subject to the terms and contribution schedules agreed among the participating members at the time of creation.</p>
          <p><strong>15.2.</strong> Axoora acts solely as the technology facilitator of Pay Circles and does not guarantee the contributions, performance, or conduct of any participant. We shall not be liable for any loss arising from a participant&apos;s failure to make a scheduled contribution, any dispute between members of a Pay Circle, or any default or disagreement regarding the distribution of collected funds. All disputes between Pay Circle participants are to be resolved among the members themselves.</p>
        </div>

        {/* 16. Global eSIM Data Plans */}
        <div className="flex flex-col gap-3 pt-4 border-t border-[#edf1f7] dark:border-slate-800">
          <h3 className="text-xl font-bold text-[#161c22] dark:text-white">16. Global eSIM Data Plans</h3>
          <p><strong>16.1.</strong> The App may allow you to purchase international eSIM data plans for use when travelling outside Nigeria. These eSIM plans are provided by third-party global carrier networks and are subject to the terms and conditions of the relevant carrier. Axoora acts as a reseller or facilitator of these plans and is not the telecommunications service provider.</p>
          <p><strong>16.2.</strong> We do not guarantee the speed, coverage, reliability, or availability of any third-party carrier network, nor are we liable for regional network fluctuations, service outages, or hardware incompatibilities with your device. You are responsible for verifying that your device supports eSIM technology and is compatible with the selected plan before purchase. Refund and cancellation terms for eSIM plans will be disclosed at the point of purchase.</p>
        </div>

        {/* 17. Solar Financing */}
        <div className="flex flex-col gap-3 pt-4 border-t border-[#edf1f7] dark:border-slate-800">
          <h3 className="text-xl font-bold text-[#161c22] dark:text-white">17. Solar Financing</h3>
          <p><strong>17.1.</strong> The App may offer solar energy instalment financing, enabling you to acquire solar equipment on credit terms. Solar financing is a credit product and is subject to separate credit approval based on your creditworthiness assessment, in addition to the general Loan terms set out in Section 8 of these Terms.</p>
          <p><strong>17.2.</strong> The specific terms of each solar financing arrangement, including the equipment description, total cost, deposit amount (if any), instalment schedule, interest rate, APR, any collateral or asset-lock terms, and the consequences of default will be clearly disclosed to you on the App before you opt in, in accordance with the disclosure requirements of the CBN Consumer Protection Regulations. The cooling-off period and early repayment provisions set out in Sections 8.6 and 8.7 of these Terms apply equally to solar financing products.</p>
        </div>

        {/* 18. Intellectual Property */}
        <div className="flex flex-col gap-3 pt-4 border-t border-[#edf1f7] dark:border-slate-800">
          <h3 className="text-xl font-bold text-[#161c22] dark:text-white">18. Intellectual Property</h3>
          <p><strong>18.1.</strong> All intellectual property rights in and to the App, the Platform, and the Services, including but not limited to copyrights, trademarks, service marks, trade names, logos, domain names, designs, source code, databases, software, and all associated documentation and content, are and shall remain the exclusive property of Axoora or its licensors. Nothing in these Terms grants you any ownership interest in any intellectual property of Axoora.</p>
          <p><strong>18.2.</strong> Subject to your compliance with these Terms, we grant you a limited, non-exclusive, non-transferable, revocable licence to download, install, and use the App on your personal mobile device solely for the purpose of accessing the Services for your own personal use. This licence does not include the right to sublicence, distribute, or make the App available to any third party.</p>
          <p><strong>18.3.</strong> You must not: (a) copy, reproduce, modify, adapt, translate, or create derivative works based on the App or any part thereof; (b) reverse engineer, decompile, disassemble, or otherwise attempt to derive the source code of the App; (c) distribute, sublicence, lease, rent, loan, or otherwise make the App available to any third party; (d) remove, obscure, or alter any copyright, trademark, or other proprietary rights notices appearing on or in the App; or (e) use the App or any content therein for any commercial purpose not expressly authorised by us in writing.</p>
        </div>

        {/* 19. Prohibited Activities */}
        <div className="flex flex-col gap-3 pt-4 border-t border-[#edf1f7] dark:border-slate-800">
          <h3 className="text-xl font-bold text-[#161c22] dark:text-white">19. Prohibited Activities</h3>
          <p><strong>19.1.</strong> You agree that you shall not use your Account or the Services for any of the following purposes or activities: (a) money laundering or the proceeds of crime; (b) fraud, forgery, or any dishonest or deceptive activity; (c) terrorism financing or proliferation financing; (d) any activity that violates applicable Nigerian law or any international sanctions regime; (e) providing false, misleading, or fraudulent information to us; (f) allowing any third party to access or use your Account or security credentials; (g) circumventing, disabling, or otherwise interfering with any security features of the App or the Platform; (h) using automated means, bots, scrapers, or similar technology to access the Platform; (i) harassing, threatening, or abusing our staff, agents, or other customers; or (j) any activity that we reasonably determine is detrimental to the integrity, reputation, or security of the Services.</p>
          <p><strong>19.2.</strong> If we determine, in our sole discretion, that you have engaged in or attempted to engage in any prohibited activity, we reserve the right to: (a) reverse the relevant Transaction; (b) suspend or terminate your Account; (c) report the activity to the relevant law enforcement agency, regulatory authority, or Credit Bureau; (d) pursue civil or criminal remedies against you; and (e) claim damages and recover all costs and expenses (including legal fees) incurred as a result of your conduct.</p>
        </div>

        {/* 20. Liability and Disclaimers */}
        <div className="flex flex-col gap-3 pt-4 border-t border-[#edf1f7] dark:border-slate-800">
          <h3 className="text-xl font-bold text-[#161c22] dark:text-white">20. Liability and Disclaimers</h3>
          <p><strong>20.1.</strong> The Services are provided on an “as is” and “as available” basis. To the fullest extent permitted by applicable law, we make no representations or warranties of any kind, whether express, implied, or statutory, regarding the Services, including but not limited to warranties of merchantability, fitness for a particular purpose, accuracy, completeness, reliability, availability, or non-infringement.</p>
          <p><strong>20.2.</strong> To the maximum extent permitted by applicable law, we shall not be liable to you or any third party for any indirect, incidental, special, consequential, exemplary, or punitive damages, including but not limited to loss of profits, revenue, data, business, anticipated savings, or goodwill, arising out of or in connection with your use of or inability to use the Services, whether based in contract, tort (including negligence), strict liability, or any other legal theory, even if we have been advised of the possibility of such damages.</p>
          <p><strong>20.3.</strong> We shall not be liable for any loss or damage arising from: (a) failures, interruptions, or errors in telecommunications networks, internet service providers, payment processors, or other third-party systems over which we have no control; (b) any act or omission of any third party, including our MFB Partner&apos;s correspondent banks or payment infrastructure providers; (c) any unauthorised access to your Account resulting from your failure to safeguard your security credentials or your device; or (d) any force majeure event, including but not limited to war, civil unrest, natural disaster, pandemic, governmental action, strikes, power failure, or any other event beyond our reasonable control.</p>
          <p><strong>20.4.</strong> Nothing in these Terms shall exclude or limit our liability for: (a) death or personal injury caused by our negligence or the negligence of our employees, agents, or subcontractors; (b) fraud or fraudulent misrepresentation; or (c) any other liability that cannot be lawfully excluded or limited under Nigerian law.</p>
          <p><strong>20.5.</strong> Subject to Section 20.4, our total aggregate liability to you for all claims arising out of or in connection with these Terms or the Services shall not exceed the total Fees actually paid by you to us in the twelve (12) month period immediately preceding the date on which the first such claim arose.</p>
        </div>

        {/* 21. Indemnification */}
        <div className="flex flex-col gap-3 pt-4 border-t border-[#edf1f7] dark:border-slate-800">
          <h3 className="text-xl font-bold text-[#161c22] dark:text-white">21. Indemnification</h3>
          <p><strong>21.1.</strong> You agree to indemnify, defend, and hold harmless Axoora, its MFB Partner, their respective subsidiaries, affiliates, officers, directors, employees, agents, and representatives from and against any and all claims, demands, actions, proceedings, liabilities, losses, damages, costs, and expenses (including reasonable legal fees) arising out of or in connection with: (a) any breach by you of these Terms or any Related Policy; (b) your use of the Services for any unlawful purpose or in violation of applicable law; (c) any false, misleading, or inaccurate information provided by you; (d) any unauthorised use of your Account resulting from your failure to comply with your security obligations under these Terms; and (e) any infringement by you of the intellectual property rights or other rights of any third party.</p>
          <p><strong>21.2.</strong> Your indemnification obligations under this Section 21 shall survive the termination or expiry of these Terms and the closure of your Account.</p>
        </div>

        {/* 22. Complaints and Dispute Resolution */}
        <div className="flex flex-col gap-3 pt-4 border-t border-[#edf1f7] dark:border-slate-800">
          <h3 className="text-xl font-bold text-[#161c22] dark:text-white">22. Complaints and Dispute Resolution</h3>
          <p><strong>22.1.</strong> We are committed to resolving complaints promptly and fairly. If you have a complaint about the Services, you may submit it through any of the following channels: (a) the in-app complaints or support feature; (b) email to <a href="mailto:support@axoora.ai" className="text-[#0976da] underline">support@axoora.ai</a>; or (c) telephone at +2348138076729.</p>
          <p><strong>22.2.</strong> Upon receipt of your complaint, we will: (a) acknowledge your complaint within twenty-four (24) hours, providing you with a unique tracking number, contact details for the complaints desk, the expected resolution timeline, and available escalation options; (b) investigate and use reasonable efforts to resolve your complaint within the timeframes prescribed by the CBN Consumer Protection Regulations (as set out in Annexure D thereof); and (c) communicate the resolution to you in writing, including the basis for our decision, your right to request a second-level review, and your right to escalate the complaint to the CBN if you remain dissatisfied.</p>
          <p><strong>22.3.</strong> If you are dissatisfied with the outcome of our internal complaints process, you may escalate your complaint to the Consumer Protection Department of the Central Bank of Nigeria by writing to the Director, Consumer Protection Department, CBN, Abuja, or by sending an email to <a href="mailto:cpd@cbn.gov.ng" className="text-[#0976da] underline">cpd@cbn.gov.ng</a>.</p>
        </div>

        {/* 23. Suspension and Termination */}
        <div className="flex flex-col gap-3 pt-4 border-t border-[#edf1f7] dark:border-slate-800">
          <h3 className="text-xl font-bold text-[#161c22] dark:text-white">23. Suspension and Termination</h3>
          <p><strong>23.1.</strong> We may immediately suspend your Account without prior notice if: (a) we reasonably suspect that your Account is being used for money laundering, terrorism financing, fraud, or any other unlawful activity; (b) we are required to do so by any regulatory authority, law enforcement agency, or court order; (c) we reasonably believe that your Account has been compromised or is being accessed by an unauthorised person; or (d) there is an imminent risk to the security or integrity of the Platform or the Services.</p>
          <p><strong>23.2.</strong> We may suspend or terminate your Account upon twenty-one (21) days&apos; written notice if: (a) you breach any provision of these Terms and fail to remedy such breach within the notice period; (b) you fail to provide requested KYC or other compliance documentation; or (c) we decide, in our sole discretion and for any lawful reason, to discontinue providing the Services to you.</p>
          <p><strong>23.3.</strong> You may close your Account at any time by submitting a closure request through the App or by contacting our customer support, provided that: (a) you have repaid in full all outstanding Loan balances, interest, Fees, and any other amounts owed to us; and (b) there is no restraining judicial or quasi-judicial order, regulatory directive, or law enforcement instruction prohibiting the closure of your Account.</p>
          <p><strong>23.4.</strong> Upon termination or closure of your Account: (a) all outstanding Loan balances, interest, Fees, and charges become immediately due and payable; (b) any remaining credit balance in your Account, after deducting all amounts owed to us, will be returned to you by transfer to a bank account designated by you; and (c) your licence to use the App will automatically terminate, and you must delete the App from your device.</p>
          <p><strong>23.5.</strong> If there is no debit or credit activity on your Account (excluding interest and charges) for a continuous period of six (6) months, your Account will be classified as dormant. We may restrict operations on a dormant Account and require you to submit fresh identification and KYC documentation before reactivating the Account. If your Account remains dormant and we are unable to contact you, we may close the Account and hold any remaining funds in a suspense account pending your instructions.</p>
          <p><strong>23.6.</strong> Termination of your Account shall not affect any rights, obligations, or liabilities that have accrued prior to the date of termination, including but not limited to your obligation to repay outstanding Loans and your indemnification obligations under these Terms of Service.</p>
        </div>

        {/* 24. Changes to Terms */}
        <div className="flex flex-col gap-3 pt-4 border-t border-[#edf1f7] dark:border-slate-800">
          <h3 className="text-xl font-bold text-[#161c22] dark:text-white">24. Changes to Terms</h3>
          <p><strong>24.1.</strong> We reserve the right to amend, modify, or supplement these Terms at any time. For material changes, we will provide you with at least twenty-one (21) days&apos; prior notice through the App, by email, or by SMS before such changes take effect.</p>
          <p><strong>24.2.</strong> For non-material or administrative changes, we may update these Terms by posting the revised version on the App. You are responsible for reviewing the Terms periodically. The most current version of these Terms will always be available on the App.</p>
          <p><strong>24.3.</strong> Your continued use of the Services after the effective date of any amended Terms constitutes your acceptance of and agreement to be bound by such amended Terms. If you do not agree to any amended Terms, you must immediately cease using the Services and close your Account in accordance with Section 23.</p>
        </div>

        {/* 25. General Provisions */}
        <div className="flex flex-col gap-3 pt-4 border-t border-[#edf1f7] dark:border-slate-800">
          <h3 className="text-xl font-bold text-[#161c22] dark:text-white">25. General Provisions</h3>
          <p><strong>25.1. Governing Law:</strong> These Terms and any disputes arising out of or in connection with them shall be governed by and construed in accordance with the laws of the Federal Republic of Nigeria.</p>
          <p><strong>25.2. Severability:</strong> If any provision of these Terms is held to be invalid, illegal, or unenforceable by a court of competent jurisdiction, such invalidity, illegality, or unenforceability shall not affect the validity of the remaining provisions of these Terms, which shall continue in full force and effect.</p>
          <p><strong>25.3. Waiver:</strong> No failure or delay by us in exercising any right, power, or remedy under these Terms shall operate as a waiver thereof, nor shall any single or partial exercise of any right, power, or remedy preclude any further exercise of that or any other right, power, or remedy.</p>
          <p><strong>25.4. Assignment:</strong> We may assign, transfer, or delegate any of our rights or obligations under these Terms to any third party, including our MFB Partner, an affiliate, or a successor entity, without your prior consent, provided that such assignment does not materially diminish the protections afforded to you under these Terms. You may not assign, transfer, or delegate any of your rights or obligations under these Terms to any third party without our prior written consent.</p>
          <p><strong>25.5. Entire Agreement:</strong> These Terms, together with the Related Policies and any supplementary terms applicable to specific products or services, constitute the entire agreement between you and Axoora regarding your use of the Services and supersede all prior or contemporaneous agreements, understandings, negotiations, or representations, whether written or oral, relating to the subject matter hereof.</p>
          <p><strong>25.6. Notices:</strong> Any notice required or permitted under these Terms shall be given in writing and shall be deemed to have been duly given when: (a) delivered personally; (b) sent by registered post to your last known address on our records; (c) sent by email to the email address registered with your Account; or (d) communicated through the App or by SMS to your registered phone number. You agree to keep your contact details up to date at all times.</p>
          <p><strong>25.7. Force Majeure:</strong> We shall not be in breach of these Terms or otherwise liable for any failure or delay in the performance of any obligation under these Terms if such failure or delay results from events, circumstances, or causes beyond our reasonable control, including but not limited to acts of God, war, terrorism, civil unrest, pandemic, epidemic, governmental action or restriction, sanctions, embargo, power failure, telecommunications failure, internet disruption, fire, flood, earthquake, or industrial disputes. The time for performance of any obligation affected by a force majeure event shall be extended for a period equal to the duration of such event.</p>
          <p><strong>25.8. Language:</strong> These Terms are written in the English language, and English shall be the governing language for all communications between you and Axoora in connection with the Services.</p>
          <p><strong>25.9. Regulatory Compliance:</strong> We are subject to the supervision and regulation of the CBN and other relevant Nigerian regulatory authorities. You acknowledge that our obligations under applicable laws, regulations, and directives may require us to take actions that override or modify the terms of this agreement, and we shall not be liable for any loss arising from our compliance with such requirements.</p>
        </div>

        {/* 26. Governing Law and Dispute Resolution */}
        <div className="flex flex-col gap-3 pt-4 border-t border-[#edf1f7] dark:border-slate-800">
          <h3 className="text-xl font-bold text-[#161c22] dark:text-white">
            26. Governing Law and Dispute Resolution
          </h3>
          <p><strong>26.1.</strong> These Terms shall be governed by and construed in accordance with the laws of the Federal Republic of Nigeria.</p>
          <p><strong>26.2.</strong> In the event of any dispute arising out of or in connection with these Terms, you agree to first attempt to resolve the dispute through our internal complaints process set out in Section 22. The parties shall use their good faith efforts to resolve any dispute amicably upon being notified of the dispute.</p>
          <p><strong>26.3.</strong> If the dispute is not resolved through the internal complaints process, the dispute shall be referred to Arbitration on an individual basis.</p>
          <p><strong>26.4.</strong> The provisions of this Section 26 shall survive the termination or expiry of these Terms and constitute an irrevocable consent by each party to any proceedings commenced under this Section.</p>
        </div>

        {/* 27. Deposit Insurance */}
        <div className="flex flex-col gap-3 pt-4 border-t border-[#edf1f7] dark:border-slate-800">
          <h3 className="text-xl font-bold text-[#161c22] dark:text-white">27. Deposit Insurance</h3>
          <p><strong>27.1.</strong> Your deposits held through our MFB Partner are insured under the deposit insurance scheme administered by the Nigeria Deposit Insurance Corporation (NDIC) in accordance with the Nigeria Deposit Insurance Corporation Act 2023. The deposit insurance scheme is designed to protect depositors by providing insurance coverage for deposits held with licensed financial institutions.</p>
          <p><strong>27.2.</strong> In the event of a revocation of the operating licence of our MFB Partner or an actual suspension of payment to depositors, each depositor is entitled to receive from the NDIC a maximum insured amount as prescribed by applicable law (currently Two Hundred Thousand Naira (₦200,000) for depositors of Microfinance Banks, pursuant to Section 25(1)(b) of the NDIC Act 2023). The NDIC Board may vary this amount from time to time, and any variation will apply automatically.</p>
          <p><strong>27.3.</strong> The deposit insurance provided by the NDIC is subject to the terms and conditions of the NDIC Act 2023 and any regulations issued thereunder. You are encouraged to familiarise yourself with the scope and limitations of NDIC deposit insurance coverage. For more information, please visit the NDIC website at <a href="https://www.ndic.gov.ng" target="_blank" rel="noopener noreferrer" className="text-[#0976da] underline">www.ndic.gov.ng</a>.</p>
        </div>

        {/* 28. Contact Information */}
        <div className="flex flex-col gap-3 pt-4 border-t border-[#edf1f7] dark:border-slate-800">
          <h3 className="text-xl font-bold text-[#161c22] dark:text-white">28. Contact Information</h3>
          <p><strong>28.1.</strong> If you have any questions, complaints, or inquiries regarding these Terms, your Account, or the Services, please contact us through any of the following channels:</p>
          <div className="p-5 rounded-2xl bg-[#f7f9fb] dark:bg-slate-800/60 border border-[#dde3ea] dark:border-slate-700 text-sm flex flex-col gap-1.5">
            <p><strong className="text-[#161c22] dark:text-white">Company Name:</strong> Axoora Financial Technologies Limited</p>
            <p><strong className="text-[#161c22] dark:text-white">Address:</strong> Suite 08 Block C, Cappador Mall, 85 Aguiyi Ironsi Street Maitama, Abuja</p>
            <p><strong className="text-[#161c22] dark:text-white">Email:</strong> <a href="mailto:support@axoora.ai" className="text-[#0976da] underline">support@axoora.ai</a></p>
            <p><strong className="text-[#161c22] dark:text-white">Telephone:</strong> +2348138076729</p>
          </div>
          <p>
            For complaints that cannot be resolved through our internal process, you may escalate to the Consumer Protection Department of the Central Bank of Nigeria at <a href="mailto:cpd@cbn.gov.ng" className="text-[#0976da] underline">cpd@cbn.gov.ng</a>.
          </p>
          <p className="font-semibold text-[#161c22] dark:text-white pt-2">
            By registering for an Account or using the Services, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service and Customer Agreement.
          </p>
        </div>
      </div>
    </div>
  );
};
