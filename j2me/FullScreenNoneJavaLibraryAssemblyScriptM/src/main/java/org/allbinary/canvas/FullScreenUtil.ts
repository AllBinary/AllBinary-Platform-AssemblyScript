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
// package org.allbinary.canvas
// import javax.microedition.lcdui.Canvas
// import javax.microedition.lcdui.CommandListener
// import org.allbinary.game.configuration.feature.Features
// import org.allbinary.game.configuration.feature.MainFeatureFactory

@global export class FullScreenUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.canvas.FullScreenUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (FullScreenUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); FullScreenUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        FullScreenUtil.jclinitDone = true;
        FullScreenUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: FullScreenUtil | null = null;
    static get instance(): FullScreenUtil | null {
        FullScreenUtil.jclinit();
        return FullScreenUtil.jv_instance;
    }
    static set instance(value: FullScreenUtil | null) {
        FullScreenUtil.jclinit();
        FullScreenUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        FullScreenUtil.jv_instance = new FullScreenUtil().jinit_FullScreenUtil_0();
    }

    jinit_FullScreenUtil_0(): FullScreenUtil {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): FullScreenUtil | null {
        return FullScreenUtil.instance;
    }
    

    initOnRun(fullScreenInterface: Canvas | null, commandListener: CommandListener | null): void {
        if (JThrowable.pending !== null) return;
        if (commandListener != null) {
            this.init(fullScreenInterface); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    init(fullScreenInterface: Canvas | null): void {
    }
    

    isScreenChange(isFullScreen: bool): bool {
        if (JThrowable.pending !== null) return false;
        let mainFeatureFactory: MainFeatureFactory | null = MainFeatureFactory.getInstance(); if (JThrowable.pending !== null) return false;
        let features: Features | null = Features.getInstance(); if (JThrowable.pending !== null) return false;
        if (features!.isFeature(mainFeatureFactory!.FULL_SCREEN) != isFullScreen) { if (JThrowable.pending !== null) return false;
            return true;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    isScreenChangeCanvas(fullScreenInterface: Canvas | null): bool {
        if (JThrowable.pending !== null) return false;
        return this.isScreenChange(false);
    }
}

