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
// package org.allbinary.graphics.paint

@global export class NullInitUpdatePaintable extends InitUpdatePaintable {

    jclassName(): string {
        return "org.allbinary.graphics.paint.NullInitUpdatePaintable";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NullInitUpdatePaintable.jclinitDone) return;
        const jsaved = JThrowable.take(); NullInitUpdatePaintable.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NullInitUpdatePaintable.jclinitDone = true;
        NullInitUpdatePaintable.jclinit_SINGLETON(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_SINGLETON: NullInitUpdatePaintable | null = null;
    static get SINGLETON(): NullInitUpdatePaintable | null {
        NullInitUpdatePaintable.jclinit();
        return NullInitUpdatePaintable.jv_SINGLETON;
    }
    static set SINGLETON(value: NullInitUpdatePaintable | null) {
        NullInitUpdatePaintable.jclinit();
        NullInitUpdatePaintable.jv_SINGLETON = value;
    }
    static jclinit_SINGLETON(): void {
        NullInitUpdatePaintable.jv_SINGLETON = new NullInitUpdatePaintable().jinit_NullInitUpdatePaintable_0();
    }
    

    jinit_NullInitUpdatePaintable_0(): NullInitUpdatePaintable {
        if (JThrowable.pending !== null) return this;
        super.jinit_InitUpdatePaintable_0();
        return this;
    }
    

    static getInstance(): InitUpdatePaintable | null {
        return NullInitUpdatePaintable.SINGLETON;
    }
}

