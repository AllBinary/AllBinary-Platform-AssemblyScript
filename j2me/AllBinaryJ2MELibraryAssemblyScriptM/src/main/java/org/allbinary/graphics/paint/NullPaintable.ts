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

@global export class NullPaintable extends Paintable {

    jclassName(): string {
        return "org.allbinary.graphics.paint.NullPaintable";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NullPaintable.jclinitDone) return;
        const jsaved = JThrowable.take(); NullPaintable.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NullPaintable.jclinitDone = true;
        NullPaintable.jclinit_SINGLETON(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_SINGLETON: NullPaintable | null = null;
    static get SINGLETON(): NullPaintable | null {
        NullPaintable.jclinit();
        return NullPaintable.jv_SINGLETON;
    }
    static set SINGLETON(value: NullPaintable | null) {
        NullPaintable.jclinit();
        NullPaintable.jv_SINGLETON = value;
    }
    static jclinit_SINGLETON(): void {
        NullPaintable.jv_SINGLETON = new NullPaintable().jinit_NullPaintable_0();
    }
    

    jinit_NullPaintable_0(): NullPaintable {
        if (JThrowable.pending !== null) return this;
        super.jinit_Paintable_0();
        return this;
    }
    

    static getInstance(): Paintable | null {
        return NullPaintable.SINGLETON;
    }
}

