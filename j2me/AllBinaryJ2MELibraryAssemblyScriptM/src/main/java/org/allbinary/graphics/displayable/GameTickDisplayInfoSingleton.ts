/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2022 AllBinary 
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
// package org.allbinary.graphics.displayable

@global export class GameTickDisplayInfoSingleton extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.displayable.GameTickDisplayInfoSingleton";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (GameTickDisplayInfoSingleton.jclinitDone) return;
        const jsaved = JThrowable.take(); GameTickDisplayInfoSingleton.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        GameTickDisplayInfoSingleton.jclinitDone = true;
        GameTickDisplayInfoSingleton.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: GameTickDisplayInfoSingleton | null = null;
    static get instance(): GameTickDisplayInfoSingleton | null {
        GameTickDisplayInfoSingleton.jclinit();
        return GameTickDisplayInfoSingleton.jv_instance;
    }
    static set instance(value: GameTickDisplayInfoSingleton | null) {
        GameTickDisplayInfoSingleton.jclinit();
        GameTickDisplayInfoSingleton.jv_instance = value;
    }
    static jclinit_instance(): void {
        GameTickDisplayInfoSingleton.jv_instance = new GameTickDisplayInfoSingleton().jinit_GameTickDisplayInfoSingleton_0();
    }
    displayInfoSingleton: DisplayInfoSingleton | null = null;
    lastWidth: i32 = 0;
    lastHeight: i32 = 0;
    lastHalfWidth: i32 = 0;
    lastHalfHeight: i32 = 0;

    jfields_GameTickDisplayInfoSingleton(): void {
    this.displayInfoSingleton = DisplayInfoSingleton.getInstance();
    this.lastWidth = this.displayInfoSingleton!.getLastWidth();
    this.lastHeight = this.displayInfoSingleton!.getLastHeight();
    this.lastHalfWidth = this.displayInfoSingleton!.getLastHalfWidth();
    this.lastHalfHeight = this.displayInfoSingleton!.getLastHalfHeight();
    }

    jinit_GameTickDisplayInfoSingleton_0(): GameTickDisplayInfoSingleton {
        super.jinit_JObject_0();
        this.jfields_GameTickDisplayInfoSingleton();
        return this;
    }
    

    static getInstance(): GameTickDisplayInfoSingleton | null {
        return GameTickDisplayInfoSingleton.instance;
    }
    

    update(): void {
        if (JThrowable.pending !== null) return;
        { const jt = this.displayInfoSingleton!.getLastWidth(); if (JThrowable.pending !== null) return; this.lastWidth = jt; }; if (JThrowable.pending !== null) return;
        { const jt = this.displayInfoSingleton!.getLastHeight(); if (JThrowable.pending !== null) return; this.lastHeight = jt; }; if (JThrowable.pending !== null) return;
        { const jt = this.displayInfoSingleton!.getLastHalfWidth(); if (JThrowable.pending !== null) return; this.lastHalfWidth = jt; }; if (JThrowable.pending !== null) return;
        { const jt = this.displayInfoSingleton!.getLastHalfHeight(); if (JThrowable.pending !== null) return; this.lastHalfHeight = jt; }; if (JThrowable.pending !== null) return;
    }
    

    getLastWidth(): i32 {
        return this.lastWidth;
    }
    

    getLastHeight(): i32 {
        return this.lastHeight;
    }
    

    getLastHalfWidth(): i32 {
        return this.lastHalfWidth;
    }
    

    getLastHalfHeight(): i32 {
        return this.lastHalfHeight;
    }
}

