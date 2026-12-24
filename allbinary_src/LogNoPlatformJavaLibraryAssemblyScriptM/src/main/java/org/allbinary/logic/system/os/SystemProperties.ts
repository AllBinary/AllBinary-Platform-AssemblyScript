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
// package org.allbinary.logic.system.os

//NoPlatform
@global export class SystemProperties extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.system.os.SystemProperties";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (SystemProperties.jclinitDone) return;
        const jsaved = JThrowable.take(); SystemProperties.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        SystemProperties.jclinitDone = true;
        SystemProperties.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: SystemProperties | null = null;
    static get instance(): SystemProperties | null {
        SystemProperties.jclinit();
        return SystemProperties.jv_instance;
    }
    static set instance(value: SystemProperties | null) {
        SystemProperties.jclinit();
        SystemProperties.jv_instance = value;
    }
    static jclinit_instance(): void {
        SystemProperties.jv_instance = new SystemProperties().jinit_SystemProperties_0();
    }
    

    static getInstance(): SystemProperties | null {
        return SystemProperties.instance;
    }
    

    jinit_SystemProperties_0(): SystemProperties {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
    

    getName(): string | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getArch(): string | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getVersion(): string | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getUserHomePath(): string | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
}

