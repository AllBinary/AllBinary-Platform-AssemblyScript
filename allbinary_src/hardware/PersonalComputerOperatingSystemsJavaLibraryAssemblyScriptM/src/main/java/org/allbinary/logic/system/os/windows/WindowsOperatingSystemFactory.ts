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
// package org.allbinary.logic.system.os.windows
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.logic.communication.log.config.type.LogConfigTypeFactory
// import org.allbinary.logic.communication.log.config.type.LogConfigTypes
// import org.allbinary.logic.system.os.GenericOperatingSystem
// import org.allbinary.logic.system.os.NoOperatingSystem
// import org.allbinary.logic.system.os.OperatingSystems
// import org.allbinary.logic.system.os.SystemProperties
// import org.allbinary.string.CommonStrings

@global export class WindowsOperatingSystemFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.system.os.windows.WindowsOperatingSystemFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (WindowsOperatingSystemFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); WindowsOperatingSystemFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        WindowsOperatingSystemFactory.jclinitDone = true;
        WindowsOperatingSystemFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: WindowsOperatingSystemFactory | null = null;
    static get instance(): WindowsOperatingSystemFactory | null {
        WindowsOperatingSystemFactory.jclinit();
        return WindowsOperatingSystemFactory.jv_instance;
    }
    static set instance(value: WindowsOperatingSystemFactory | null) {
        WindowsOperatingSystemFactory.jclinit();
        WindowsOperatingSystemFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        WindowsOperatingSystemFactory.jv_instance = new WindowsOperatingSystemFactory().jinit_WindowsOperatingSystemFactory_0();
    }
    logUtil: LogUtil | null = null;

    jfields_WindowsOperatingSystemFactory(): void {
    this.logUtil = LogUtil.getInstance();
    }
    

    static getInstance(): WindowsOperatingSystemFactory | null {
        return WindowsOperatingSystemFactory.instance;
    }
    

    jinit_WindowsOperatingSystemFactory_0(): WindowsOperatingSystemFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_WindowsOperatingSystemFactory();
        return this;
    }
    

    getOperatingSystemInstance(): GenericOperatingSystem | null {
        if (JThrowable.pending !== null) return null;
        do {
            let operatingSystems: OperatingSystems | null = OperatingSystems.getInstance(); if (JThrowable.pending !== null) break;
            let osName: string | null = jnn(SystemProperties.getInstance()).getName(); if (JThrowable.pending !== null) break;
            let operatingSystemInterface: GenericOperatingSystem | null = null;
            if (JString.compareTo1(jsnn(osName), jnn(operatingSystems).WINDOWS_NT) == 0) { if (JThrowable.pending !== null) break;
                { const jt = new WindowsOS().jinit_WindowsOS_0(); if (JThrowable.pending !== null) break; operatingSystemInterface = jt; }; if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break; if (JString.compareTo1(jsnn(osName), jnn(operatingSystems).WINDOWS_10) == 0) { if (JThrowable.pending !== null) break;
                { const jt = new WindowsOS().jinit_WindowsOS_0(); if (JThrowable.pending !== null) break; operatingSystemInterface = jt; }; if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break; if (JString.compareTo1(jsnn(osName), jnn(operatingSystems).WINDOWS_11) == 0) { if (JThrowable.pending !== null) break;
                { const jt = new WindowsOS().jinit_WindowsOS_0(); if (JThrowable.pending !== null) break; operatingSystemInterface = jt; }; if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break; if (JString.compareTo1(jsnn(osName), jnn(operatingSystems).WINDOWS2000) == 0) { if (JThrowable.pending !== null) break;
                { const jt = new WindowsOS().jinit_WindowsOS_0(); if (JThrowable.pending !== null) break; operatingSystemInterface = jt; }; if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break; if (JString.compareTo1(jsnn(osName), jnn(operatingSystems).WINDOWS_XP) == 0) { if (JThrowable.pending !== null) break;
                { const jt = new WindowsOS().jinit_WindowsOS_0(); if (JThrowable.pending !== null) break; operatingSystemInterface = jt; }; if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break; if (JString.compareTo1(jsnn(osName), jnn(operatingSystems).WINDOWS_VISTA) == 0) { if (JThrowable.pending !== null) break;
                { const jt = new WindowsOS().jinit_WindowsOS_0(); if (JThrowable.pending !== null) break; operatingSystemInterface = jt; }; if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break;
                if (jnn(operatingSystems).isUnknownSpecificOSAllowed()) { if (JThrowable.pending !== null) break;
                    { const jt = new WindowsOS().jinit_WindowsOS_0(); if (JThrowable.pending !== null) break; operatingSystemInterface = jt; }; if (JThrowable.pending !== null) break;
                } else { if (JThrowable.pending !== null) break;
                    { JThrowable.raise(new JException().jinit_JException_1(jstr("Specific Windows OS Not Supported: ") + jstr(osName))); break; }
                } if (JThrowable.pending !== null) break;
            } } } } } } if (JThrowable.pending !== null) break;
            return operatingSystemInterface;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            if (LogConfigTypes.LOGGING!.contains(jnp<LogConfigTypeFactory | null>(LogConfigTypeFactory.getInstance()).FACTORYERROR)) { if (JThrowable.pending !== null) return null;
                let commonStrings: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) return null;
                this.logUtil!.put(commonStrings!.EXCEPTION, this, commonStrings!.GET_INSTANCE, e); if (JThrowable.pending !== null) return null;
            } if (JThrowable.pending !== null) return null;
            return NoOperatingSystem.NO_OPERATING_SYSTEM;
        } if (JThrowable.pending !== null) return null;
        return null;
    }
}

