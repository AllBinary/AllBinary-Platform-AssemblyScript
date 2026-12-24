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
// package org.allbinary.logic.communication.log.config.type
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD

@global export class LogConfigTypes extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.communication.log.config.type.LogConfigTypes";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (LogConfigTypes.jclinitDone) return;
        const jsaved = JThrowable.take(); LogConfigTypes.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        LogConfigTypes.jclinitDone = true;
        LogConfigTypes.jclinit_LOGGING(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_LOGGING: BasicArrayList | null = null;
    static get LOGGING(): BasicArrayList | null {
        LogConfigTypes.jclinit();
        return LogConfigTypes.jv_LOGGING;
    }
    static set LOGGING(value: BasicArrayList | null) {
        LogConfigTypes.jclinit();
        LogConfigTypes.jv_LOGGING = value;
    }
    static jclinit_LOGGING(): void {
        LogConfigTypes.jv_LOGGING = new BasicArrayListD().jinit_BasicArrayListD_0();
    }
    

    jinit_LogConfigTypes_0(): LogConfigTypes {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
}

