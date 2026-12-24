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

@global export class NullLocationPaintable extends LocationPaintable {

    jclassName(): string {
        return "org.allbinary.graphics.paint.NullLocationPaintable";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NullLocationPaintable.jclinitDone) return;
        const jsaved = JThrowable.take(); NullLocationPaintable.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NullLocationPaintable.jclinitDone = true;
        NullLocationPaintable.jclinit_instanceC(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instanceC: NullLocationPaintable | null = null;
    static get instanceC(): NullLocationPaintable | null {
        NullLocationPaintable.jclinit();
        return NullLocationPaintable.jv_instanceC;
    }
    static set instanceC(value: NullLocationPaintable | null) {
        NullLocationPaintable.jclinit();
        NullLocationPaintable.jv_instanceC = value;
    }
    static jclinit_instanceC(): void {
        NullLocationPaintable.jv_instanceC = new NullLocationPaintable().jinit_NullLocationPaintable_0();
    }

    jinit_NullLocationPaintable_0(): NullLocationPaintable {
        super.jinit_LocationPaintable_0();
        return this;
    }
    

    static getInstance(): NullLocationPaintable | null {
        return NullLocationPaintable.instanceC;
    }
}

