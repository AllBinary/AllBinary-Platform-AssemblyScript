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
// package org.allbinary.globals

@global export class URLGLOBALS extends JObject {

    jclassName(): string {
        return "org.allbinary.globals.URLGLOBALS";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (URLGLOBALS.jclinitDone) return;
        const jsaved = JThrowable.take(); URLGLOBALS.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        URLGLOBALS.jclinitDone = true;
        URLGLOBALS.jclinit_urlGlobalsInterface(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_urlGlobalsInterface: UrlGlobalsInterface | null = null;
    static get urlGlobalsInterface(): UrlGlobalsInterface | null {
        URLGLOBALS.jclinit();
        return URLGLOBALS.jv_urlGlobalsInterface;
    }
    static set urlGlobalsInterface(value: UrlGlobalsInterface | null) {
        URLGLOBALS.jclinit();
        URLGLOBALS.jv_urlGlobalsInterface = value;
    }
    static jclinit_urlGlobalsInterface(): void {
        URLGLOBALS.jv_urlGlobalsInterface = AppUrlGlobals.NULL_APP_URL_GLOBALS;
    }

    jinit_URLGLOBALS_0(): URLGLOBALS {
        super.jinit_JObject_0();
        return this;
    }
    

    static init(urlGlobalsInterface: UrlGlobalsInterface | null): void {
        if (JThrowable.pending !== null) return;
        URLGLOBALS.urlGlobalsInterface = urlGlobalsInterface;
    }
    

    static isTestingMode(): bool {
        if (JThrowable.pending !== null) return false;
        return URLGLOBALS.urlGlobalsInterface!.isTestingMode();
    }
    

    static getWebappPath(): string | null {
        if (JThrowable.pending !== null) return null;
        return URLGLOBALS.urlGlobalsInterface!.getWebappPath();
    }
    

    static getTestHtmlPath(): string | null {
        if (JThrowable.pending !== null) return null;
        return URLGLOBALS.urlGlobalsInterface!.getTestHtmlPath();
    }
    

    static getMainPath(): string | null {
        if (JThrowable.pending !== null) return null;
        return URLGLOBALS.urlGlobalsInterface!.getMainPath();
    }
}

