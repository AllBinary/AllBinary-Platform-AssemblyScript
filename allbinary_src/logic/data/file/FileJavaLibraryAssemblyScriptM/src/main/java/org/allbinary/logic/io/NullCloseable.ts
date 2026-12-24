/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2025 AllBinary 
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
// package org.allbinary.logic.io
// import java.io.Closeable
// import java.io.IOException

@global export class NullCloseable extends JObject implements JCloseable {

    jclassName(): string {
        return "org.allbinary.logic.io.NullCloseable";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NullCloseable.jclinitDone) return;
        const jsaved = JThrowable.take(); NullCloseable.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NullCloseable.jclinitDone = true;
        NullCloseable.jclinit_NULL_CLOSEABLE(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_CLOSEABLE: NullCloseable | null = null;
    static get NULL_CLOSEABLE(): NullCloseable | null {
        NullCloseable.jclinit();
        return NullCloseable.jv_NULL_CLOSEABLE;
    }
    static set NULL_CLOSEABLE(value: NullCloseable | null) {
        NullCloseable.jclinit();
        NullCloseable.jv_NULL_CLOSEABLE = value;
    }
    static jclinit_NULL_CLOSEABLE(): void {
        NullCloseable.jv_NULL_CLOSEABLE = new NullCloseable().jinit_NullCloseable_0();
    }

    jinit_NullCloseable_0(): NullCloseable {
        super.jinit_JObject_0();
        return this;
    }
    

    close(): void {
    }
}

