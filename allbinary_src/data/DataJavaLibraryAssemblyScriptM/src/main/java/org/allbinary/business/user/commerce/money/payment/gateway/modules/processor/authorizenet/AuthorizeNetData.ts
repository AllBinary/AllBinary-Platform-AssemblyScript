/*
 *
 * AllBinary Open License Version 1
 * Copyright (c) 2011 AllBinary
 * 
 * By agreeing to this license you and any business entity you represent are
 * legally bound to the AllBinary Open License Version 1 legal agreement.
 * 
 * You may obtain the AllBinary Open License Version 1 legal agreement from
 * AllBinary or the root directory of AllBinary's AllBinary Platform repository.
 * 
 * Created By: Travis Berthelot
 *  
 */
// Generated Code Do Not Modify
// package org.allbinary.business.user.commerce.money.payment.gateway.modules.processor.authorizenet

@global export class AuthorizeNetData extends JObject {

    jclassName(): string {
        return "org.allbinary.business.user.commerce.money.payment.gateway.modules.processor.authorizenet.AuthorizeNetData";
    }
    @lazy static readonly X_LOGIN: string | null = "x_login";
    @lazy static readonly X_TRAN_KEY: string | null = "x_tran_key";
    @lazy static readonly X_VERSION: string | null = "x_version";
    @lazy static readonly X_TEST_REQUEST: string | null = "x_test_request";
    @lazy static readonly X_RELAY_RESPONSE: string | null = "x_relay_response";
    @lazy static readonly X_DUPLICATE_WINDOW: string | null = "x_duplicate_window";
    @lazy static readonly X_FIRST_NAME: string | null = "x_first_name";
    @lazy static readonly X_LAST_NAME: string | null = "x_last_name";
    @lazy static readonly X_COMPANY: string | null = "x_company";
    @lazy static readonly X_ADDRESS: string | null = "x_address";
    @lazy static readonly X_CITY: string | null = "x_city";
    @lazy static readonly X_STATE: string | null = "x_state";
    @lazy static readonly X_ZIP: string | null = "x_zip";
    @lazy static readonly X_COUNTRY: string | null = "x_country";
    @lazy static readonly X_PHONE: string | null = "x_phone";
    @lazy static readonly X_FAX: string | null = "x_fax";
    @lazy static readonly X_CUST_ID: string | null = "x_cust_id";
    @lazy static readonly X_CUSTOMER_IP: string | null = "x_customer_ip";
    @lazy static readonly X_CUSTOMER_TAX_ID: string | null = "x_customer_tax_id";
    @lazy static readonly X_EMAIL_CUSTOMER: string | null = "x_email_customer";
    @lazy static readonly X_EMAIL: string | null = "x_email";
    @lazy static readonly X_EMAIL_MERCHANT: string | null = "x_email_merchant";
    @lazy static readonly X_INVOICE_NUM: string | null = "x_invoice_num";
    @lazy static readonly X_DESCRIPTION: string | null = "x_description";
    @lazy static readonly X_SHIP_TO_FIRST_NAME: string | null = "x_ship_to_first_name";
    @lazy static readonly X_SHIP_TO_LAST_NAME: string | null = "x_ship_to_last_name";
    @lazy static readonly X_SHIP_TO_COMPANY: string | null = "x_ship_to_company";
    @lazy static readonly X_SHIP_TO_ADDRESS: string | null = "x_ship_to_address";
    @lazy static readonly X_SHIP_TO_CITY: string | null = "x_ship_to_city";
    @lazy static readonly X_SHIP_TO_STATE: string | null = "x_ship_to_state";
    @lazy static readonly X_SHIP_TO_ZIP: string | null = "x_ship_to_zip";
    @lazy static readonly X_SHIP_TO_COUNTRY: string | null = "x_ship_to_country";
    @lazy static readonly X_AMOUNT: string | null = "x_amount";
    @lazy static readonly X_CURRENCY_CODE: string | null = "x_currency_code";
    @lazy static readonly X_METHOD: string | null = "x_method";
    @lazy static readonly X_TYPE: string | null = "x_type";
    @lazy static readonly X_RECURRING_BILLING: string | null = "x_recurring_billing";
    @lazy static readonly X_BANK_ABA_CODE: string | null = "x_bank_aba_code";
    @lazy static readonly X_BANK_ACCT_NUM: string | null = "x_bank_acct_num";
    @lazy static readonly X_BANK_ACCT_TYPE: string | null = "x_bank_acct_type";
    @lazy static readonly X_BANK_NAME: string | null = "x_bank_name";
    @lazy static readonly X_BANK_ACCT_NAME: string | null = "x_bank_acct_name";
    @lazy static readonly X_ECHECK_TYPE: string | null = "x_echeck_type";
    @lazy static readonly X_CARD_NUM: string | null = "x_card_num";
    @lazy static readonly X_EXP_DATE: string | null = "x_exp_date";
    @lazy static readonly X_CARD_CODE: string | null = "x_card_code";
    @lazy static readonly X_TRANS_ID: string | null = "x_trans_id";
    @lazy static readonly X_AUTH_CODE: string | null = "x_auth_code";
    @lazy static readonly X_PO_NUM: string | null = "x_po_num";
    @lazy static readonly X_TAX: string | null = "x_tax";
    @lazy static readonly X_TAX_EXEMPT: string | null = "x_tax_exempt";
    @lazy static readonly X_FREIGHT: string | null = "x_freight";
    @lazy static readonly X_DUTY: string | null = "x_duty";
    

    jinit_AuthorizeNetData_0(): AuthorizeNetData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
}

