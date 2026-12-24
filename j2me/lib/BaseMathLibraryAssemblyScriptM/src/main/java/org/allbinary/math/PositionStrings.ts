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
// package org.allbinary.math
// import jsinterop.annotations.JsType
// import jsinterop.annotations.JsMethod
// import jsinterop.annotations.JsProperty

@global export class PositionStrings extends JObject {

    jclassName(): string {
        return "org.allbinary.math.PositionStrings";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (PositionStrings.jclinitDone) return;
        const jsaved = JThrowable.take(); PositionStrings.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        PositionStrings.jclinitDone = true;
        PositionStrings.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: PositionStrings | null = null;
    static get instance(): PositionStrings | null {
        PositionStrings.jclinit();
        return PositionStrings.jv_instance;
    }
    static set instance(value: PositionStrings | null) {
        PositionStrings.jclinit();
        PositionStrings.jv_instance = value;
    }
    static jclinit_instance(): void {
        PositionStrings.jv_instance = new PositionStrings().jinit_PositionStrings_0();
    }
    X: string | null = null;
    Y: string | null = null;
    X_LABEL: string | null = null;
    Y_LABEL: string | null = null;
    Z_LABEL: string | null = null;
    DX_LABEL: string | null = null;
    DY_LABEL: string | null = null;
    DZ_LABEL: string | null = null;

    jfields_PositionStrings(): void {
    this.X = "x";
    this.Y = "y";
    this.X_LABEL = "x: ";
    this.Y_LABEL = "y: ";
    this.Z_LABEL = "z: ";
    this.DX_LABEL = "dx: ";
    this.DY_LABEL = "dy: ";
    this.DZ_LABEL = "dz: ";
    }

    jinit_PositionStrings_0(): PositionStrings {
        super.jinit_JObject_0();
        this.jfields_PositionStrings();
        return this;
    }
    

    static getInstance(): PositionStrings | null {
        return PositionStrings.instance;
    }
}

