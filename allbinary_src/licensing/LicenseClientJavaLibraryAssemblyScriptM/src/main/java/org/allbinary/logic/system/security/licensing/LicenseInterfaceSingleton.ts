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

@global export class LicenseInterfaceSingleton extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.system.security.licensing.LicenseInterfaceSingleton";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (LicenseInterfaceSingleton.jclinitDone) return;
        const jsaved = JThrowable.take(); LicenseInterfaceSingleton.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        LicenseInterfaceSingleton.jclinitDone = true;
        LicenseInterfaceSingleton.jclinit_licenseInterface(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_licenseInterface: AbeLicenseInterface | null = null;
    static get licenseInterface(): AbeLicenseInterface | null {
        LicenseInterfaceSingleton.jclinit();
        return LicenseInterfaceSingleton.jv_licenseInterface;
    }
    static set licenseInterface(value: AbeLicenseInterface | null) {
        LicenseInterfaceSingleton.jclinit();
        LicenseInterfaceSingleton.jv_licenseInterface = value;
    }
    static jclinit_licenseInterface(): void {
        LicenseInterfaceSingleton.jv_licenseInterface = AbeNoLicense.getInstance();
    }

    jinit_LicenseInterfaceSingleton_0(): LicenseInterfaceSingleton {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): AbeLicenseInterface | null {
        return LicenseInterfaceSingleton.licenseInterface;
    }
    

    static init(licenseInterface: AbeLicenseInterface | null): void {
        if (JThrowable.pending !== null) return;
        if (licenseInterface != null) {
            LicenseInterfaceSingleton.licenseInterface = licenseInterface;
        }
    }
}

