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
// import org.allbinary.string.CommonStrings

@global export class LicenseTypeFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.system.security.licensing.LicenseTypeFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (LicenseTypeFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); LicenseTypeFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        LicenseTypeFactory.jclinitDone = true;
        LicenseTypeFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: LicenseTypeFactory | null = null;
    static get instance(): LicenseTypeFactory | null {
        LicenseTypeFactory.jclinit();
        return LicenseTypeFactory.jv_instance;
    }
    static set instance(value: LicenseTypeFactory | null) {
        LicenseTypeFactory.jclinit();
        LicenseTypeFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        LicenseTypeFactory.jv_instance = new LicenseTypeFactory().jinit_LicenseTypeFactory_0();
    }
    UNKNOWN: LicenseType | null = null;
    DEMO: LicenseType | null = null;
    NORMAL: LicenseType | null = null;

    jfields_LicenseTypeFactory(): void {
    this.UNKNOWN = new LicenseType().jinit_LicenseType_1(jnp<CommonStrings | null>(CommonStrings.getInstance()).UNKNOWN);
    this.DEMO = new LicenseType().jinit_LicenseType_1("Demo");
    this.NORMAL = new LicenseType().jinit_LicenseType_1("Normal");
    }

    jinit_LicenseTypeFactory_0(): LicenseTypeFactory {
        super.jinit_JObject_0();
        this.jfields_LicenseTypeFactory();
        return this;
    }
    

    static getInstance(): LicenseTypeFactory | null {
        return LicenseTypeFactory.instance;
    }
    

    getInstance1(name: string | null): LicenseType | null {
        if (JThrowable.pending !== null) return null;
        if (JString.compareTo1(jsnp(this.DEMO!.getName()), name) == 0) { if (JThrowable.pending !== null) return null;
            return this.DEMO;
        } else { if (JThrowable.pending !== null) return null; if (JString.compareTo1(jsnp(this.NORMAL!.getName()), name) == 0) { if (JThrowable.pending !== null) return null;
            return this.NORMAL;
        } } if (JThrowable.pending !== null) return null;
        return this.UNKNOWN;
    }
}

