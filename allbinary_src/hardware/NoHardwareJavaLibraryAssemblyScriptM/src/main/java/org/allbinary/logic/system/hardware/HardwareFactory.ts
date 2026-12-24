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
// package org.allbinary.logic.system.hardware
// import org.allbinary.logic.system.os.OperatingSystemInterface

@global export class HardwareFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.system.hardware.HardwareFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (HardwareFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); HardwareFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        HardwareFactory.jclinitDone = true;
        HardwareFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: HardwareFactory | null = null;
    static get instance(): HardwareFactory | null {
        HardwareFactory.jclinit();
        return HardwareFactory.jv_instance;
    }
    static set instance(value: HardwareFactory | null) {
        HardwareFactory.jclinit();
        HardwareFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        HardwareFactory.jv_instance = new HardwareFactory().jinit_HardwareFactory_0();
    }
    SINGLETON: HardwareInterface | null = null;

    jfields_HardwareFactory(): void {
    this.SINGLETON = NoHardware.getInstance();
    }
    

    static getInstance(): HardwareFactory | null {
        return HardwareFactory.instance;
    }
    

    jinit_HardwareFactory_0(): HardwareFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_HardwareFactory();
        return this;
    }
    

    getInstance1(os: OperatingSystemInterface | null): HardwareInterface | null {
        if (JThrowable.pending !== null) return null;
        do {
            return this.SINGLETON;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            { JThrowable.raise(e); return null; }
        } if (JThrowable.pending !== null) return null;
        return null;
    }
}

