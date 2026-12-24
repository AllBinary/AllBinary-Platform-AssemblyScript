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
// package org.allbinary.media.audio
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.string.CommonStrings

@global export class AllBinaryMediaManagerShutdown extends JObject {

    jclassName(): string {
        return "org.allbinary.media.audio.AllBinaryMediaManagerShutdown";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (AllBinaryMediaManagerShutdown.jclinitDone) return;
        const jsaved = JThrowable.take(); AllBinaryMediaManagerShutdown.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        AllBinaryMediaManagerShutdown.jclinitDone = true;
        AllBinaryMediaManagerShutdown.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: AllBinaryMediaManagerShutdown | null = null;
    static get instance(): AllBinaryMediaManagerShutdown | null {
        AllBinaryMediaManagerShutdown.jclinit();
        return AllBinaryMediaManagerShutdown.jv_instance;
    }
    static set instance(value: AllBinaryMediaManagerShutdown | null) {
        AllBinaryMediaManagerShutdown.jclinit();
        AllBinaryMediaManagerShutdown.jv_instance = value;
    }
    static jclinit_instance(): void {
        AllBinaryMediaManagerShutdown.jv_instance = new AllBinaryMediaManagerShutdown().jinit_AllBinaryMediaManagerShutdown_0();
    }

    jinit_AllBinaryMediaManagerShutdown_0(): AllBinaryMediaManagerShutdown {
        super.jinit_JObject_0();
        return this;
    }
    

    static shutdown(soundsFactoryInterface: SoundsFactoryInterface | null): void {
        if (JThrowable.pending !== null) return;
        let logUtil: LogUtil | null = LogUtil.getInstance(); if (JThrowable.pending !== null) return;
        let commonStrings: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) return;
        logUtil!.putF(commonStrings!.START, AllBinaryMediaManagerShutdown.instance, "shutdown"); if (JThrowable.pending !== null) return;
        AllBinaryMediaManager.shutdown(soundsFactoryInterface); if (JThrowable.pending !== null) return;
    }
}

