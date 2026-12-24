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
// package org.allbinary.animation.text

@global export class TextChangeListener extends JObject {

    jclassName(): string {
        return "org.allbinary.animation.text.TextChangeListener";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (TextChangeListener.jclinitDone) return;
        const jsaved = JThrowable.take(); TextChangeListener.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        TextChangeListener.jclinitDone = true;
        TextChangeListener.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: TextChangeListener | null = null;
    static get instance(): TextChangeListener | null {
        TextChangeListener.jclinit();
        return TextChangeListener.jv_instance;
    }
    static set instance(value: TextChangeListener | null) {
        TextChangeListener.jclinit();
        TextChangeListener.jv_instance = value;
    }
    static jclinit_instance(): void {
        TextChangeListener.jv_instance = new TextChangeListener().jinit_TextChangeListener_0();
    }

    jinit_TextChangeListener_0(): TextChangeListener {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): TextChangeListener | null {
        return TextChangeListener.instance;
    }
    

    onMeasure(): void {
    }
}

