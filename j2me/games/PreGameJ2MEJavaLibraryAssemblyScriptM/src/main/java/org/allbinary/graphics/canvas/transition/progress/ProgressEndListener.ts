/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2026 AllBinary 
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
// package org.allbinary.graphics.canvas.transition.progress

@global export class ProgressEndListener extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.canvas.transition.progress.ProgressEndListener";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ProgressEndListener.jclinitDone) return;
        const jsaved = JThrowable.take(); ProgressEndListener.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ProgressEndListener.jclinitDone = true;
        ProgressEndListener.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: ProgressEndListener | null = null;
    static get instance(): ProgressEndListener | null {
        ProgressEndListener.jclinit();
        return ProgressEndListener.jv_instance;
    }
    static set instance(value: ProgressEndListener | null) {
        ProgressEndListener.jclinit();
        ProgressEndListener.jv_instance = value;
    }
    static jclinit_instance(): void {
        ProgressEndListener.jv_instance = new ProgressEndListener().jinit_ProgressEndListener_0();
    }

    jinit_ProgressEndListener_0(): ProgressEndListener {
        super.jinit_JObject_0();
        return this;
    }
    

    onEndEvent(): void {
    }
}

