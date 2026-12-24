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
// package org.allbinary.logic.communication.log
// import org.allbinary.logic.NullUtil
// import org.allbinary.logic.string.StringUtil

//ActualPlatform
@global export class LogFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.communication.log.LogFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (LogFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); LogFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        LogFactory.jclinitDone = true;
        LogFactory.jclinit_LOG(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_LOG: Log | null = null;
    static get LOG(): Log | null {
        LogFactory.jclinit();
        return LogFactory.jv_LOG;
    }
    static set LOG(value: Log | null) {
        LogFactory.jclinit();
        LogFactory.jv_LOG = value;
    }
    static jclinit_LOG(): void {
        LogFactory.jv_LOG = new Log().jinit_Log_4(jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING, jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT, jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING, jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT);
    }

    jinit_LogFactory_0(): LogFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstanceD(): Log | null {
        if (JThrowable.pending !== null) return null;
        let stringUtil: StringUtil | null = StringUtil.getInstance(); if (JThrowable.pending !== null) return null;
        let nullUtil: NullUtil | null = NullUtil.getInstance(); if (JThrowable.pending !== null) return null;
        return new Log().jinit_Log_4(stringUtil!.EMPTY_STRING, nullUtil!.NULL_OBJECT, stringUtil!.EMPTY_STRING, nullUtil!.NULL_OBJECT);
    }
    

    static getInstance4(specialMessage: string | null, anyType: Object | null, functionName: string | null, exception: Object | null): Log | null {
        if (JThrowable.pending !== null) return null;
        return new Log().jinit_Log_4(specialMessage, anyType, functionName, exception);
    }
    

    static getInstanceF(specialMessage: string | null, anyType: Object | null, functionName: string | null): Log | null {
        return LogFactory.LOG;
    }
}

