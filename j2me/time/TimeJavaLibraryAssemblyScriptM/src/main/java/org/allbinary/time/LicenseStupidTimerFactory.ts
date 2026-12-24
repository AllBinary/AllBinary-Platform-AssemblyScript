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
// package org.allbinary.time

@global export class LicenseStupidTimerFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.time.LicenseStupidTimerFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (LicenseStupidTimerFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); LicenseStupidTimerFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        LicenseStupidTimerFactory.jclinitDone = true;
        LicenseStupidTimerFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: StupidTimer | null = null;
    static get instance(): StupidTimer | null {
        LicenseStupidTimerFactory.jclinit();
        return LicenseStupidTimerFactory.jv_instance;
    }
    static set instance(value: StupidTimer | null) {
        LicenseStupidTimerFactory.jclinit();
        LicenseStupidTimerFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        LicenseStupidTimerFactory.jv_instance = new StupidTimer().jinit_StupidTimer_0();
    }

    jinit_LicenseStupidTimerFactory_0(): LicenseStupidTimerFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): StupidTimer | null {
        return LicenseStupidTimerFactory.instance;
    }
}

