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
// package org.allbinary.business.quoterequest

@global export class QuoteRequestData extends JObject {

    jclassName(): string {
        return "org.allbinary.business.quoterequest.QuoteRequestData";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (QuoteRequestData.jclinitDone) return;
        const jsaved = JThrowable.take(); QuoteRequestData.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        QuoteRequestData.jclinitDone = true;
        QuoteRequestData.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: QuoteRequestData | null = null;
    static get instance(): QuoteRequestData | null {
        QuoteRequestData.jclinit();
        return QuoteRequestData.jv_instance;
    }
    static set instance(value: QuoteRequestData | null) {
        QuoteRequestData.jclinit();
        QuoteRequestData.jv_instance = value;
    }
    static jclinit_instance(): void {
        QuoteRequestData.jv_instance = new QuoteRequestData().jinit_QuoteRequestData_0();
    }
    ID: string | null = null;
    PROJECT_INFO: string | null = null;
    CUSTOMER_COMMENTS: string | null = null;
    BUDGET: string | null = null;
    TIMEFRAME: string | null = null;
    COMMENTS: string | null = null;

    jfields_QuoteRequestData(): void {
    this.ID = "QUOTEREQUEST_ID";
    this.PROJECT_INFO = "QUOTEREQUEST_PROJECT_INFO";
    this.CUSTOMER_COMMENTS = "QUOTEREQUEST_CUSTOMER_COMMENTS";
    this.BUDGET = "QUOTEREQUEST_BUDGET";
    this.TIMEFRAME = "QUOTEREQUEST_TIMEFRAME";
    this.COMMENTS = "QUOTEREQUEST_COMMENTS";
    }
    

    static getInstance(): QuoteRequestData | null {
        return QuoteRequestData.instance;
    }
    

    jinit_QuoteRequestData_0(): QuoteRequestData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_QuoteRequestData();
        return this;
    }
}

