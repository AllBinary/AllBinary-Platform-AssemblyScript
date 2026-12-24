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

@global export class LicenseStrings extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.system.security.licensing.LicenseStrings";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (LicenseStrings.jclinitDone) return;
        const jsaved = JThrowable.take(); LicenseStrings.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        LicenseStrings.jclinitDone = true;
        LicenseStrings.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: LicenseStrings | null = null;
    static get instance(): LicenseStrings | null {
        LicenseStrings.jclinit();
        return LicenseStrings.jv_instance;
    }
    static set instance(value: LicenseStrings | null) {
        LicenseStrings.jclinit();
        LicenseStrings.jv_instance = value;
    }
    static jclinit_instance(): void {
        LicenseStrings.jv_instance = new LicenseStrings().jinit_LicenseStrings_0();
    }
    LOCKED: string | null = null;

    jfields_LicenseStrings(): void {
    this.LOCKED = "Demo Locked Feature";
    }

    jinit_LicenseStrings_0(): LicenseStrings {
        super.jinit_JObject_0();
        this.jfields_LicenseStrings();
        return this;
    }
    

    static getInstance(): LicenseStrings | null {
        return LicenseStrings.instance;
    }
}

