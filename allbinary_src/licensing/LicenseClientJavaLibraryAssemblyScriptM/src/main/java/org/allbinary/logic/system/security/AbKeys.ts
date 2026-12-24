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
// package org.allbinary.logic.system.security
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.logic.system.security.licensing.AbeClientInformationInterface
// import org.allbinary.logic.system.security.licensing.AbeLicenseInterfaceFactory
// import org.allbinary.logic.system.security.licensing.LicensingException

@global export class AbKeys extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.system.security.AbKeys";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (AbKeys.jclinitDone) return;
        const jsaved = JThrowable.take(); AbKeys.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        AbKeys.jclinitDone = true;
        AbKeys.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: AbKeys | null = null;
    static get instance(): AbKeys | null {
        AbKeys.jclinit();
        return AbKeys.jv_instance;
    }
    static set instance(value: AbKeys | null) {
        AbKeys.jclinit();
        AbKeys.jv_instance = value;
    }
    static jclinit_instance(): void {
        AbKeys.jv_instance = new AbKeys().jinit_AbKeys_0();
    }
    logUtil: LogUtil | null = null;

    jfields_AbKeys(): void {
    this.logUtil = LogUtil.getInstance();
    }
    

    static getInstance(): AbKeys | null {
        return AbKeys.instance;
    }
    

    jinit_AbKeys_0(): AbKeys {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_AbKeys();
        return this;
    }
    

    getKey(abeClientInformation: AbeClientInformationInterface | null, keyName: string | null): string | null {
        if (JThrowable.pending !== null) return null;
        do {
            jnn(this.logUtil).putF(jstr("Getting Key: ") + jstr(keyName), this, "getKey"); if (JThrowable.pending !== null) break;
            if (JString.compareTo1(jsnn(keyName), "DirectX 8") == 0 || JString.compareTo1(jsnn(keyName), "DirectX") == 0 || JString.compareTo1(jsnn(keyName), "Low Level") == 0 || JString.compareTo1(jsnn(keyName), "System Drivers") == 0) { if (JThrowable.pending !== null) break;
                return "Temp For Input Library";
            } if (JThrowable.pending !== null) break;
            { const jrv = jnn(jnn(AbeLicenseInterfaceFactory.getInstance()).getLicenseInstance(abeClientInformation)).getKey(keyName); if (JThrowable.pending !== null) break; return jrv; }
        } while (false); if (JThrowable.pending != null && JThrowable.pending instanceof LicensingException) {
            let e: LicensingException | null = changetype<LicensingException | null>(JThrowable.take());
            { JThrowable.raise(e); return null; }
        } else if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put("Licensing Failure", this, "getKey()", e); if (JThrowable.pending !== null) return null;
            { JThrowable.raise(new LicensingException().jinit_LicensingException_1("Unknown License Failure")); return null; }
        } if (JThrowable.pending !== null) return null;
        return null;
    }
}

