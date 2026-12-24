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
// package org.allbinary.logic.communication.http
// import org.allbinary.string.CommonSeps

@global export class HttpData extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.communication.http.HttpData";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (HttpData.jclinitDone) return;
        const jsaved = JThrowable.take(); HttpData.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        HttpData.jclinitDone = true;
        HttpData.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: HttpData | null = null;
    static get instance(): HttpData | null {
        HttpData.jclinit();
        return HttpData.jv_instance;
    }
    static set instance(value: HttpData | null) {
        HttpData.jclinit();
        HttpData.jv_instance = value;
    }
    static jclinit_instance(): void {
        HttpData.jv_instance = new HttpData().jinit_HttpData_0();
    }
    EQUALS: string | null = null;
    PARAM_SEP: string | null = null;
    URL_PARAM_SEP: string | null = null;
    URL_LABEL: string | null = null;

    jfields_HttpData(): void {
    
    
    
    this.URL_LABEL = "Url: ";
    }
    

    static getInstance(): HttpData | null {
        return HttpData.instance;
    }
    

    jinit_HttpData_0(): HttpData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_HttpData();
        let commonSeps: CommonSeps | null = CommonSeps.getInstance(); if (JThrowable.pending !== null) return this;
        this.EQUALS = commonSeps!.EQUALS;
        this.PARAM_SEP = commonSeps!.AMPERSAND;
        this.URL_PARAM_SEP = commonSeps!.QUESTION;
        return this;
    }
}

