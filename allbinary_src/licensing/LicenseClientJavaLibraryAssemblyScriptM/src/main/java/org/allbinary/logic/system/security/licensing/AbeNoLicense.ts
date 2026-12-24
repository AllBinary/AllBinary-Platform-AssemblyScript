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
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD

@global export class AbeNoLicense extends JObject implements AbeLicenseInterface {

    jclassName(): string {
        return "org.allbinary.logic.system.security.licensing.AbeNoLicense";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (AbeNoLicense.jclinitDone) return;
        const jsaved = JThrowable.take(); AbeNoLicense.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        AbeNoLicense.jclinitDone = true;
        AbeNoLicense.jclinit_abeNoLicense(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_abeNoLicense: AbeNoLicense | null = null;
    static get abeNoLicense(): AbeNoLicense | null {
        AbeNoLicense.jclinit();
        return AbeNoLicense.jv_abeNoLicense;
    }
    static set abeNoLicense(value: AbeNoLicense | null) {
        AbeNoLicense.jclinit();
        AbeNoLicense.jv_abeNoLicense = value;
    }
    static jclinit_abeNoLicense(): void {
        AbeNoLicense.jv_abeNoLicense = new AbeNoLicense().jinit_AbeNoLicense_0();
    }
    serverVector: BasicArrayList | null = null;

    jfields_AbeNoLicense(): void {
    this.serverVector = new BasicArrayListD().jinit_BasicArrayListD_0();
    }
    

    jinit_AbeNoLicense_0(): AbeNoLicense {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_AbeNoLicense();
        return this;
    }
    

    static getInstance(): AbeNoLicense | null {
        return AbeNoLicense.abeNoLicense;
    }
    

    hasKey(): bool {
        return false;
    }
    

    getKey(keyName: string | null): string | null {
        if (JThrowable.pending !== null) return null;
        return jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING;
    }
    

    getLicenseId(): string | null {
        if (JThrowable.pending !== null) return null;
        return jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING;
    }
    

    getSpecial(): string | null {
        if (JThrowable.pending !== null) return null;
        return jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING;
    }
    

    getServers(): BasicArrayList | null {
        return this.serverVector;
    }
    

    isValid(): bool {
        return false;
    }
    

    getLicenseType(): LicenseType | null {
        if (JThrowable.pending !== null) return null;
        return jnp<LicenseTypeFactory | null>(LicenseTypeFactory.getInstance()).UNKNOWN;
    }
}

