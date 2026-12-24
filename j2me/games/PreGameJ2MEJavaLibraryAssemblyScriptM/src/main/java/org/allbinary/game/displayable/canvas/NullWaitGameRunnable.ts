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
// package org.allbinary.game.displayable.canvas

@global export class NullWaitGameRunnable extends GameRunnable {

    jclassName(): string {
        return "org.allbinary.game.displayable.canvas.NullWaitGameRunnable";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NullWaitGameRunnable.jclinitDone) return;
        const jsaved = JThrowable.take(); NullWaitGameRunnable.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NullWaitGameRunnable.jclinitDone = true;
        NullWaitGameRunnable.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: GameRunnable | null = null;
    static get instance(): GameRunnable | null {
        NullWaitGameRunnable.jclinit();
        return NullWaitGameRunnable.jv_instance;
    }
    static set instance(value: GameRunnable | null) {
        NullWaitGameRunnable.jclinit();
        NullWaitGameRunnable.jv_instance = value;
    }
    static jclinit_instance(): void {
        NullWaitGameRunnable.jv_instance = new NullWaitGameRunnable().jinit_NullWaitGameRunnable_0();
    }

    jinit_NullWaitGameRunnable_0(): NullWaitGameRunnable {
        super.jinit_GameRunnable_0();
        return this;
    }
    

    static getInstance(): GameRunnable | null {
        return NullWaitGameRunnable.instance;
    }
}

