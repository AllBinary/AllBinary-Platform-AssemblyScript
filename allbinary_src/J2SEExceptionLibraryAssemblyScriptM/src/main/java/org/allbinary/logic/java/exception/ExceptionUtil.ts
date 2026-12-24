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
// package org.allbinary.logic.java.exception
// import java.io.ByteArrayOutputStream
// import java.io.PrintStream

//ActualPlatform
@global export class ExceptionUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.java.exception.ExceptionUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ExceptionUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); ExceptionUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ExceptionUtil.jclinitDone = true;
        ExceptionUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
        ExceptionUtil.jclinit_PRETEND_EXCEPTION(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: ExceptionUtil | null = null;
    static get instance(): ExceptionUtil | null {
        ExceptionUtil.jclinit();
        return ExceptionUtil.jv_instance;
    }
    static set instance(value: ExceptionUtil | null) {
        ExceptionUtil.jclinit();
        ExceptionUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        ExceptionUtil.jv_instance = new ExceptionUtil().jinit_ExceptionUtil_0();
    }
    @lazy static jv_PRETEND_EXCEPTION: JException | null = null;
    static get PRETEND_EXCEPTION(): JException | null {
        ExceptionUtil.jclinit();
        return ExceptionUtil.jv_PRETEND_EXCEPTION;
    }
    static set PRETEND_EXCEPTION(value: JException | null) {
        ExceptionUtil.jclinit();
        ExceptionUtil.jv_PRETEND_EXCEPTION = value;
    }
    static jclinit_PRETEND_EXCEPTION(): void {
        ExceptionUtil.jv_PRETEND_EXCEPTION = new JException().jinit_JException_1("Not Really An Exception");
    }
    NONE: string | null = null;

    jfields_ExceptionUtil(): void {
    this.NONE = "No Stack Trace";
    }
    

    static getInstance(): ExceptionUtil | null {
        return ExceptionUtil.instance;
    }
    

    jinit_ExceptionUtil_0(): ExceptionUtil {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_ExceptionUtil();
        return this;
    }
    

    getStackTrace(e: JThrowable | null): string | null {
        if (JThrowable.pending !== null) return null;
        if (e != null) {
            let byteArrayOutputStream: JByteArrayOutputStream | null = new JByteArrayOutputStream().jinit_JByteArrayOutputStream_0(); if (JThrowable.pending !== null) return null;
            let printStream: JPrintStream | null = new JPrintStream().jinit_JPrintStream_1(byteArrayOutputStream); if (JThrowable.pending !== null) return null;
            e!.printStackTrace(printStream); if (JThrowable.pending !== null) return null;
            let output: string | null = JObject.jtoString(byteArrayOutputStream); if (JThrowable.pending !== null) return null;
            return JString.new1(output);
        } if (JThrowable.pending !== null) return null;
        return this.NONE;
    }
}

