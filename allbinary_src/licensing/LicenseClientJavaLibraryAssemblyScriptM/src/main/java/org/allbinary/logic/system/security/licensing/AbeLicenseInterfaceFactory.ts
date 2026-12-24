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
// package org.allbinary.logic.system.security.licensing
// import java.io.IOException
// import java.util.Calendar
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.logic.system.security.licensing.client.AbeLicenseClient
// import org.allbinary.string.CommonStrings

@global export class AbeLicenseInterfaceFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.system.security.licensing.AbeLicenseInterfaceFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (AbeLicenseInterfaceFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); AbeLicenseInterfaceFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        AbeLicenseInterfaceFactory.jclinitDone = true;
        AbeLicenseInterfaceFactory.jclinit_SINGLETON(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_SINGLETON: AbeLicenseInterfaceFactory | null = null;
    static get SINGLETON(): AbeLicenseInterfaceFactory | null {
        AbeLicenseInterfaceFactory.jclinit();
        return AbeLicenseInterfaceFactory.jv_SINGLETON;
    }
    static set SINGLETON(value: AbeLicenseInterfaceFactory | null) {
        AbeLicenseInterfaceFactory.jclinit();
        AbeLicenseInterfaceFactory.jv_SINGLETON = value;
    }
    static jclinit_SINGLETON(): void {
        AbeLicenseInterfaceFactory.jv_SINGLETON = new AbeLicenseInterfaceFactory().jinit_AbeLicenseInterfaceFactory_0();
    }
    logUtil: LogUtil | null = null;
    commonStrings: CommonStrings | null = null;
    time: i64 = 0;
    check: bool = false;
    checkPeriod: i32 = 0;
    abeLicenseInterface: AbeLicenseInterface | null = null;

    jfields_AbeLicenseInterfaceFactory(): void {
    this.logUtil = LogUtil.getInstance();
    this.commonStrings = CommonStrings.getInstance();
    this.time = (<i64>0);
    this.check = false;
    this.checkPeriod = 36000000;
    this.abeLicenseInterface = null;
    }
    

    static getInstance(): AbeLicenseInterfaceFactory | null {
        return AbeLicenseInterfaceFactory.SINGLETON;
    }
    

    jinit_AbeLicenseInterfaceFactory_0(): AbeLicenseInterfaceFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_AbeLicenseInterfaceFactory();
        return this;
    }
    

    getLicenseInstance(abeClientInformation: AbeClientInformationInterface | null): AbeLicenseInterface | null {
        if (JThrowable.pending !== null) return null;
        if (this.isTimeToGetKey()) { if (JThrowable.pending !== null) return null;
            return this.get(abeClientInformation);
        } else { if (JThrowable.pending !== null) return null;
            return this.abeLicenseInterface;
        } if (JThrowable.pending !== null) return null;
        return null;
    }
    

    get(abeClientInformation: AbeClientInformationInterface | null): AbeLicenseInterface | null {
        if (JThrowable.pending !== null) return null;
        do {
            jnn(this.logUtil).putF("Getting Keys", this, jnn(this.commonStrings).GET); if (JThrowable.pending !== null) break;
            { const jt = AbeNoLicense.getInstance(); if (JThrowable.pending !== null) break; this.abeLicenseInterface = jt; }; if (JThrowable.pending !== null) break;
            let licenseClient: AbeLicenseClient | null = new AbeLicenseClient().jinit_AbeLicenseClient_0(); if (JThrowable.pending !== null) break;
            { const jt = jnn(licenseClient).get(abeClientInformation); if (JThrowable.pending !== null) break; this.abeLicenseInterface = jt; }; if (JThrowable.pending !== null) break;
            if (this.abeLicenseInterface != null) {
                { const jarg1 = jstr("Default Key: ") + jstr(jnn(this.abeLicenseInterface).getKey(jnn(AbeClientInformationData.getInstance()).KEY)); if (JThrowable.pending !== null) break; jnn(this.logUtil).putF(jarg1, this, jnn(this.commonStrings).GET); } if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
            return this.abeLicenseInterface;
        } while (false); if (JThrowable.pending != null && JThrowable.pending instanceof JIOException) {
            let e: JIOException | null = changetype<JIOException | null>(JThrowable.take());
            this.logUtil!.put("Licensing IO Error", this, this.commonStrings!.GET, e); if (JThrowable.pending !== null) return null;
            { JThrowable.raise(new LicensingException().jinit_LicensingException_1("License Server Connection Error")); return null; }
        } else if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put("Licensing Failure", this, this.commonStrings!.GET, e); if (JThrowable.pending !== null) return null;
            { JThrowable.raise(new LicensingException().jinit_LicensingException_1(jstr("Unknown License Failure: ") + jstr(jnp(JObject.jclassOf(this)).getName()))); return null; }
        } if (JThrowable.pending !== null) return null;
        return null;
    }
    

    isTimeToGetKey(): bool {
        if (JThrowable.pending !== null) return false;
        let calendar: JCalendar | null = JCalendar.getInstance(); if (JThrowable.pending !== null) return false;
        let currentTime: i64 = calendar!.getTimeInMillis(); if (JThrowable.pending !== null) return false;
        if (this.abeLicenseInterface == null || changetype<Object | null>(this.abeLicenseInterface) == changetype<Object | null>(AbeNoLicense.getInstance()) || !this.abeLicenseInterface!.hasKey() || this.isCheck() || currentTime - (<i64>(this.checkPeriod)) > this.time) { if (JThrowable.pending !== null) return false;
            this.abeLicenseInterface = null;
            this.time = currentTime;
            return true;
        } else { if (JThrowable.pending !== null) return false;
            return false;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    setCheck(check: bool): void {
        if (JThrowable.pending !== null) return;
        this.check = check;
    }
    

    isCheck(): bool {
        return this.check;
    }
}

