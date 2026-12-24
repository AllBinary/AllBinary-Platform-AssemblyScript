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
// import org.allbinary.logic.system.os.GenericOperatingSystem
// import org.allbinary.logic.system.os.OperatingSystems
// import org.allbinary.logic.system.hardware.linux.LinuxHardware
// import org.allbinary.logic.system.hardware.windows.WindowsHardware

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
    

    static getInstance(): HardwareFactory | null {
        return HardwareFactory.instance;
    }
    

    jinit_HardwareFactory_0(): HardwareFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance1(os: GenericOperatingSystem | null): HardwareInterface | null {
        if (JThrowable.pending !== null) return null;
        do {
            let operatingSystems: OperatingSystems | null = OperatingSystems.getInstance(); if (JThrowable.pending !== null) break;
            if (JString.compareTo1(jsnn(jnn(os).getName()), jnn(operatingSystems).LINUX) == 0) { if (JThrowable.pending !== null) break;
                { const jrv = changetype<HardwareInterface | null>(new LinuxHardware().jinit_LinuxHardware_0()); if (JThrowable.pending !== null) break; return jrv; }
            } else { if (JThrowable.pending !== null) break; if (JString.indexOf1(jsnn(jnn(os).getName()), jnn(operatingSystems).WINDOWS) >= 0) { if (JThrowable.pending !== null) break;
                { const jrv = changetype<HardwareInterface | null>(new WindowsHardware().jinit_WindowsHardware_0()); if (JThrowable.pending !== null) break; return jrv; }
            } } if (JThrowable.pending !== null) break;
            { JThrowable.raise(new JException().jinit_JException_1(jstr("No Hardware Imp for: ") + jstr(jnn(os).getName()))); break; }
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            { JThrowable.raise(e); return null; }
        } if (JThrowable.pending !== null) return null;
        return null;
    }
}

