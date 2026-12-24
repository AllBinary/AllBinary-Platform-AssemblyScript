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
// package org.allbinary.logic.system.security.licensing.registration
// import org.allbinary.logic.string.StringMaker

@global export class RegistrationConfiguration extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.system.security.licensing.registration.RegistrationConfiguration";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (RegistrationConfiguration.jclinitDone) return;
        const jsaved = JThrowable.take(); RegistrationConfiguration.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        RegistrationConfiguration.jclinitDone = true;
        RegistrationConfiguration.jclinit_SINGLETON(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_SINGLETON: RegistrationConfiguration | null = null;
    static get SINGLETON(): RegistrationConfiguration | null {
        RegistrationConfiguration.jclinit();
        return RegistrationConfiguration.jv_SINGLETON;
    }
    static set SINGLETON(value: RegistrationConfiguration | null) {
        RegistrationConfiguration.jclinit();
        RegistrationConfiguration.jv_SINGLETON = value;
    }
    static jclinit_SINGLETON(): void {
        RegistrationConfiguration.jv_SINGLETON = new RegistrationConfiguration().jinit_RegistrationConfiguration_0();
    }
    registrationCode: string | null = null;
    NAME: string | null = null;

    jfields_RegistrationConfiguration(): void {
    this.registrationCode = "No Registration Code";
    this.NAME = "registrationid";
    }
    

    jinit_RegistrationConfiguration_0(): RegistrationConfiguration {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_RegistrationConfiguration();
        return this;
    }
    

    static getInstance(): RegistrationConfiguration | null {
        return RegistrationConfiguration.SINGLETON;
    }
    

    read(): void {
    }
    

    write(): void {
    }
    

    toString(): string | null {
        if (JThrowable.pending !== null) return null;
        return JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append("Registration Code: ")).append(this.getRegistrationCode()));
    }
    

    setRegistrationCode(registrationCode: string | null): void {
        if (JThrowable.pending !== null) return;
        this.registrationCode = registrationCode;
    }
    

    getRegistrationCode(): string | null {
        return this.registrationCode;
    }
}

