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
// package org.allbinary
// import javax.microedition.lcdui.Image
// import org.eclipse.swt.graphics.Resource

@global export class DisposalUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.DisposalUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (DisposalUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); DisposalUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        DisposalUtil.jclinitDone = true;
        DisposalUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: DisposalUtil | null = null;
    static get instance(): DisposalUtil | null {
        DisposalUtil.jclinit();
        return DisposalUtil.jv_instance;
    }
    static set instance(value: DisposalUtil | null) {
        DisposalUtil.jclinit();
        DisposalUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        DisposalUtil.jv_instance = new DisposalUtil().jinit_DisposalUtil_0();
    }

    jinit_DisposalUtil_0(): DisposalUtil {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): DisposalUtil | null {
        return DisposalUtil.instance;
    }
    

    disposeImage(image: Image | null): void {
    }
    

    disposeResource(resource: Resource | null): void {
        if (JThrowable.pending !== null) return;
        if (!resource!.isDisposed()) { if (JThrowable.pending !== null) return;
            resource!.dispose(); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
}

