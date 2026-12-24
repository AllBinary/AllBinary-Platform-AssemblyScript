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
// package org.allbinary.android.view

@global export class AllBinaryRenderer extends JObject {

    jclassName(): string {
        return "org.allbinary.android.view.AllBinaryRenderer";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (AllBinaryRenderer.jclinitDone) return;
        const jsaved = JThrowable.take(); AllBinaryRenderer.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        AllBinaryRenderer.jclinitDone = true;
        AllBinaryRenderer.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: AllBinaryRenderer | null = null;
    static get instance(): AllBinaryRenderer | null {
        AllBinaryRenderer.jclinit();
        return AllBinaryRenderer.jv_instance;
    }
    static set instance(value: AllBinaryRenderer | null) {
        AllBinaryRenderer.jclinit();
        AllBinaryRenderer.jv_instance = value;
    }
    static jclinit_instance(): void {
        AllBinaryRenderer.jv_instance = new AllBinaryRenderer().jinit_AllBinaryRenderer_0();
    }

    jinit_AllBinaryRenderer_0(): AllBinaryRenderer {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): AllBinaryRenderer | null {
        return AllBinaryRenderer.instance;
    }
    

    setRunnable(runnable: JRunnable | null): void {
    }
    

    clearRunnable(): void {
    }
}

