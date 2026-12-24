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
// package org.allbinary.game.displayable.canvas

@global export class NullDemoPaintable extends JObject implements DemoPaintableInterface {

    jclassName(): string {
        return "org.allbinary.game.displayable.canvas.NullDemoPaintable";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NullDemoPaintable.jclinitDone) return;
        const jsaved = JThrowable.take(); NullDemoPaintable.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NullDemoPaintable.jclinitDone = true;
        NullDemoPaintable.jclinit_NULL_DEMO_PAINTABLE(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_DEMO_PAINTABLE: NullDemoPaintable | null = null;
    static get NULL_DEMO_PAINTABLE(): NullDemoPaintable | null {
        NullDemoPaintable.jclinit();
        return NullDemoPaintable.jv_NULL_DEMO_PAINTABLE;
    }
    static set NULL_DEMO_PAINTABLE(value: NullDemoPaintable | null) {
        NullDemoPaintable.jclinit();
        NullDemoPaintable.jv_NULL_DEMO_PAINTABLE = value;
    }
    static jclinit_NULL_DEMO_PAINTABLE(): void {
        NullDemoPaintable.jv_NULL_DEMO_PAINTABLE = new NullDemoPaintable().jinit_NullDemoPaintable_0();
    }

    jinit_NullDemoPaintable_0(): NullDemoPaintable {
        super.jinit_JObject_0();
        return this;
    }
    

    showGamePaintable(): void {
    }
}

