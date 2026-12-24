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
// package org.allbinary.layer

@global export class LayerManagerNoDebug extends LayerManagerLoggingBase {

    jclassName(): string {
        return "org.allbinary.layer.LayerManagerNoDebug";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (LayerManagerNoDebug.jclinitDone) return;
        const jsaved = JThrowable.take(); LayerManagerNoDebug.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        LayerManagerNoDebug.jclinitDone = true;
        LayerManagerNoDebug.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: LayerManagerNoDebug | null = null;
    static get instance(): LayerManagerNoDebug | null {
        LayerManagerNoDebug.jclinit();
        return LayerManagerNoDebug.jv_instance;
    }
    static set instance(value: LayerManagerNoDebug | null) {
        LayerManagerNoDebug.jclinit();
        LayerManagerNoDebug.jv_instance = value;
    }
    static jclinit_instance(): void {
        LayerManagerNoDebug.jv_instance = new LayerManagerNoDebug().jinit_LayerManagerNoDebug_0();
    }

    jinit_LayerManagerNoDebug_0(): LayerManagerNoDebug {
        super.jinit_LayerManagerLoggingBase_0();
        return this;
    }
    

    static getInstance(): LayerManagerNoDebug | null {
        return LayerManagerNoDebug.instance;
    }
}

