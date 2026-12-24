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
// package org.allbinary.business.user.commerce.money.payment.gateway.modules.processor.echo

@global export class EchoPaymentGatewayData extends JObject {

    jclassName(): string {
        return "org.allbinary.business.user.commerce.money.payment.gateway.modules.processor.echo.EchoPaymentGatewayData";
    }
    @lazy static TRANSACTION_TYPE: string | null = "transaction_type";
    @lazy static MERCHANT_ECHO_ID: string | null = "merchant_echo_id";
    @lazy static ORDER_TYPE: string | null = "order_type";
    @lazy static MERCHANT_PIN: string | null = "merchant_pin";
    @lazy static ISP_ECHO_ID: string | null = "isp_echo_id";
    @lazy static ISP_PIN: string | null = "isp_pin";
    @lazy static BILLING_IP_ADDRESS: string | null = "billing_ip_address";
    @lazy static MERCHANT_EMAIL: string | null = "merchant_email";
    @lazy static AUTHORIZATION: string | null = "authorization";
    @lazy static BILLING_PREFIX: string | null = "billing_prefix";
    @lazy static BILLING_NAME: string | null = "billing_name";
    @lazy static BILLING_FIRST_NAME: string | null = "billing_first_name";
    @lazy static BILLING_LAST_NAME: string | null = "billing_last_name";
    @lazy static BILLING_COMPANY_NAME: string | null = "billing_company_name";
    @lazy static BILLING_ADDRESS1: string | null = "billing_address1";
    @lazy static BILLING_ADDRESS2: string | null = "billing_address2";
    @lazy static BILLING_CITY: string | null = "billing_city";
    @lazy static BILLING_STATE: string | null = "billing_state";
    @lazy static BILLING_ZIP: string | null = "billing_zip";
    @lazy static BILLING_COUNTRY: string | null = "billing_country";
    @lazy static BILLING_PHONE: string | null = "billing_phone";
    @lazy static BILLING_FAX: string | null = "billing_fax";
    @lazy static BILLING_EMAIL: string | null = "billing_email";
    @lazy static CC_NUMBER: string | null = "cc_number";
    @lazy static CCEXP_MONTH: string | null = "ccexp_month";
    @lazy static CCEXP_YEAR: string | null = "ccexp_year";
    @lazy static CNP_RECURRING: string | null = "cnp_recurring";
    @lazy static cnp_security: string | null = "cnp_security";
    @lazy static COUNTER: string | null = "counter";
    @lazy static DEBUG: string | null = "debug";
    @lazy static EC_ACCOUNT: string | null = "ec_account";
    @lazy static EC_ACCOUNT_TYPE: string | null = "ec_account_type";
    @lazy static EC_ADDRESS1: string | null = "ec_address1";
    @lazy static EC_ADDRESS2: string | null = "ec_address2";
    @lazy static EC_BANK_NAME: string | null = "ec_bank_name";
    @lazy static EC_CITY: string | null = "ec_city";
    @lazy static EC_EMAIL: string | null = "ec_email";
    @lazy static EC_FIRST_NAME: string | null = "ec_first_name";
    @lazy static EC_ID_COUNTRY: string | null = "ec_id_country";
    @lazy static EC_ID_EXP_MM: string | null = "ec_id_exp_mm";
    @lazy static EC_ID_EXP_DD: string | null = "ec_id_exp_dd";
    @lazy static EC_ID_EXP_YY: string | null = "ec_id_exp_yy";
    @lazy static EC_ID_NUMBER: string | null = "ec_id_number";
    @lazy static EC_ID_STATE: string | null = "ec_id_state";
    @lazy static EC_ID_TYPE: string | null = "ec_id_type";
    @lazy static EC_LAST_NAME: string | null = "ec_last_name";
    @lazy static EC_BUSINESS_NAME: string | null = "ec_BUSINESS_NAME";
    @lazy static EC_LICENSE_NUMBER: string | null = "ec_LICENSE_NUMBER";
    @lazy static EC_LICENSE_STATE: string | null = "ec_LICENSE_STATE";
    @lazy static EC_MERCHANT_REF: string | null = "ec_MERCHANT_REF";
    @lazy static EC_NBDS_CODE: string | null = "ec_NBDS_CODE";
    @lazy static EC_OTHER_NAME: string | null = "ec_other_name";
    @lazy static EC_PAYEE: string | null = "ec_payee";
    @lazy static EC_PAYMENT_TYPE: string | null = "ec_payment_type";
    @lazy static EC_RT: string | null = "ec_rt";
    @lazy static EC_SERIAL_NUMBER: string | null = "ec_serial_number";
    @lazy static EC_STATE: string | null = "ec_state";
    @lazy static EC_TRANSACTION_DT: string | null = "ec_transaction_dt";
    @lazy static EC_ZIP: string | null = "ec_zip";
    @lazy static GRAND_TOTAL: string | null = "grand_total";
    @lazy static MERCHANT_TRACE_NBR: string | null = "merchant_trace_nbr";
    @lazy static ORDER_NUMBER: string | null = "order_number";
    @lazy static ORIGINAL_AMOUNT: string | null = "original_amount";
    @lazy static ORIGINAL_TRANDATE_MM: string | null = "original_trandate_mm";
    @lazy static ORIGINAL_TRANDATE_DD: string | null = "original_trandate_dd";
    @lazy static ORIGINAL_TRANDATE_YYYY: string | null = "original_trandate_yyyy";
    @lazy static ORIGINAL_REFERENCE: string | null = "original_reference";
    @lazy static PRODUCT_DESCRIPTION: string | null = "product_description";
    @lazy static PURCHASE_ORDER_NUMBER: string | null = "purchase_order_number";
    @lazy static SALES_TAX: string | null = "sales_tax";
    

    jinit_EchoPaymentGatewayData_0(): EchoPaymentGatewayData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
}

