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
// package org.allbinary.business.init

@global export class LicenseInitInfoUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.business.init.LicenseInitInfoUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (LicenseInitInfoUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); LicenseInitInfoUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        LicenseInitInfoUtil.jclinitDone = true;
        LicenseInitInfoUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: LicenseInitInfoUtil | null = null;
    static get instance(): LicenseInitInfoUtil | null {
        LicenseInitInfoUtil.jclinit();
        return LicenseInitInfoUtil.jv_instance;
    }
    static set instance(value: LicenseInitInfoUtil | null) {
        LicenseInitInfoUtil.jclinit();
        LicenseInitInfoUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        LicenseInitInfoUtil.jv_instance = new LicenseInitInfoUtil().jinit_LicenseInitInfoUtil_0();
    }
    INITFILENAME: string | null = null;
    ABOUT: string | null = null;
    PRIVACY_POLICY: string | null = null;
    OFFICIAL_ALLBINARY_SERVICES_SERVER: string | null = null;

    jfields_LicenseInitInfoUtil(): void {
    this.INITFILENAME = "licenseinitdata.dat";
    this.ABOUT = "about";
    this.PRIVACY_POLICY = "privacy_policy";
    this.OFFICIAL_ALLBINARY_SERVICES_SERVER = "https://services.allbinary.com/LicServ/serverssl.php";
    }
    

    static getInstance(): LicenseInitInfoUtil | null {
        return LicenseInitInfoUtil.instance;
    }
    

    setFilePath(filePath: string | null): void {
    }
    

    jinit_LicenseInitInfoUtil_0(): LicenseInitInfoUtil {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_LicenseInitInfoUtil();
        return this;
    }
    

    write(initData: LicenseInitInfo | null): void {
    }
    

    read(): LicenseInitInfo | null {
        if (JThrowable.pending !== null) return null;
        return this.readAgain(0);
    }
    

    readAgain(initializeCounter: i32): LicenseInitInfo | null {
        if (JThrowable.pending !== null) return null;
        let licenseInitInfo: LicenseInitInfo | null = new LicenseInitInfo().jinit_LicenseInitInfo_0(); if (JThrowable.pending !== null) return null;
        licenseInitInfo!.clearServers(); if (JThrowable.pending !== null) return null;
        licenseInitInfo!.addServer(this.OFFICIAL_ALLBINARY_SERVICES_SERVER); if (JThrowable.pending !== null) return null;
        return licenseInitInfo;
    }
}

