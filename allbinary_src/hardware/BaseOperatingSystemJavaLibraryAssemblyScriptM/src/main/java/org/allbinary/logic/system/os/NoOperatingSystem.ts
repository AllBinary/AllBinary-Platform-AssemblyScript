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

@global export class NoOperatingSystem extends GenericOperatingSystem {

    jclassName(): string {
        return "org.allbinary.logic.system.os.NoOperatingSystem";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NoOperatingSystem.jclinitDone) return;
        const jsaved = JThrowable.take(); NoOperatingSystem.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NoOperatingSystem.jclinitDone = true;
        NoOperatingSystem.jclinit_NO_OPERATING_SYSTEM(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NO_OPERATING_SYSTEM: GenericOperatingSystem | null = null;
    static get NO_OPERATING_SYSTEM(): GenericOperatingSystem | null {
        NoOperatingSystem.jclinit();
        return NoOperatingSystem.jv_NO_OPERATING_SYSTEM;
    }
    static set NO_OPERATING_SYSTEM(value: GenericOperatingSystem | null) {
        NoOperatingSystem.jclinit();
        NoOperatingSystem.jv_NO_OPERATING_SYSTEM = value;
    }
    static jclinit_NO_OPERATING_SYSTEM(): void {
        NoOperatingSystem.jv_NO_OPERATING_SYSTEM = new GenericOperatingSystem().jinit_GenericOperatingSystem_0();
    }
    

    jinit_NoOperatingSystem_0(): NoOperatingSystem {
        if (JThrowable.pending !== null) return this;
        super.jinit_GenericOperatingSystem_0();
        return this;
    }
}

