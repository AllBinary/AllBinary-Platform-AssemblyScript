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
// package org.allbinary.graphics.opengles.renderer
// import javax.microedition.khronos.egl.EGLConfig
// import javax.microedition.khronos.opengles.GL10
// import org.allbinary.emulator.InitEmulatorFactory
// import org.allbinary.string.CommonStrings
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.logic.communication.log.PreLogUtil

@global export class EmulatorCustomRenderer extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.opengles.renderer.EmulatorCustomRenderer";
    }
    logUtil: LogUtil | null = null;
    commonStrings: CommonStrings | null = null;
    renderStrings: RendererStrings | null = null;

    jfields_EmulatorCustomRenderer(): void {
    this.logUtil = LogUtil.getInstance();
    this.commonStrings = CommonStrings.getInstance();
    this.renderStrings = RendererStrings.getInstance();
    }

    jinit_EmulatorCustomRenderer_0(): EmulatorCustomRenderer {
        super.jinit_JObject_0();
        this.jfields_EmulatorCustomRenderer();
        return this;
    }
    

    onSurfaceCreated(gl: GL10 | null, eglConfig: EGLConfig | null): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(this.commonStrings!.START, this, this.renderStrings!.ON_SURFACE_CREATED); if (JThrowable.pending !== null) return;
        let initEmulatorFactory: InitEmulatorFactory | null = InitEmulatorFactory.getInstance(); if (JThrowable.pending !== null) return;
        if (!initEmulatorFactory!.isInitEmulator()) { if (JThrowable.pending !== null) return;
            do {
                let WAIT_FOR_EMULATOR: string | null = "Waiting on Emulator Initialization";
                while ((!jnn(initEmulatorFactory).isInitEmulator()) && JThrowable.pending === null) {
                    PreLogUtil.put(WAIT_FOR_EMULATOR, this, jnn(this.renderStrings).ON_SURFACE_CREATED); if (JThrowable.pending !== null) break;
                    JThread.sleep(180); if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
            } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
                let e: JException | null = changetype<JException | null>(JThrowable.take());
                this.logUtil!.put(this.commonStrings!.EXCEPTION, this, this.renderStrings!.ON_SURFACE_CREATED, e); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
}

