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
// package org.allbinary.game.displayable.canvas
// import javax.microedition.lcdui.CommandListener
// import javax.microedition.lcdui.Graphics
// import javax.microedition.lcdui.NullCommandListener
// import org.allbinary.game.init.BasicBuildGameInitializerFactory
// import org.allbinary.game.layer.AllBinaryGameLayerManager
// import org.allbinary.game.score.NoHighScoresFactory
// import org.allbinary.logic.NullUtil
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.string.CommonStrings

@global export class NullGameCanvas extends AllBinaryGameCanvas {

    jclassName(): string {
        return "org.allbinary.game.displayable.canvas.NullGameCanvas";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NullGameCanvas.jclinitDone) return;
        const jsaved = JThrowable.take(); NullGameCanvas.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NullGameCanvas.jclinitDone = true;
        NullGameCanvas.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: Object | null = null;
    static get instance(): Object | null {
        NullGameCanvas.jclinit();
        return NullGameCanvas.jv_instance;
    }
    static set instance(value: Object | null) {
        NullGameCanvas.jclinit();
        NullGameCanvas.jv_instance = value;
    }
    static jclinit_instance(): void {
        NullGameCanvas.jv_instance = jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT;
    }
    @lazy static readonly NO_GAME: string | null = "No Background Game";
    static readonly TYPE: i32 = 1;
    runningNull: bool = false;

    jfields_NullGameCanvas(): void {
    this.runningNull = true;
    }
    

    static createNull(): NullGameCanvas | null {
        if (JThrowable.pending !== null) return null;
        do {
            { const jrv = new NullGameCanvas().jinit_NullGameCanvas_1(AllBinaryGameLayerManager.getNullInstance()); if (JThrowable.pending !== null) break; return jrv; }
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            jnp<LogUtil | null>(LogUtil.getInstance()).put(jnp<CommonStrings | null>(CommonStrings.getInstance()).EXCEPTION, "NullGameCanvas", jnp<CommonStrings | null>(CommonStrings.getInstance()).GET_INSTANCE, e); if (JThrowable.pending !== null) return null;
            { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        } if (JThrowable.pending !== null) return null;
        return null;
    }
    

    static getInstance(): NullGameCanvas | null {
        if (JThrowable.pending !== null) return null;
        if (NullGameCanvas.instance == changetype<Object | null>(jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT)) { if (JThrowable.pending !== null) return null;
            { const jt = NullGameCanvas.createNull(); if (JThrowable.pending !== null) return null; NullGameCanvas.instance = jt; }; if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return changetype<NullGameCanvas | null>(NullGameCanvas.instance);
    }
    

    static createCanvas(gameLayerManager: AllBinaryGameLayerManager | null): NullGameCanvas | null {
        if (JThrowable.pending !== null) return null;
        let nullGameCanvas: NullGameCanvas | null = new NullGameCanvas().jinit_NullGameCanvas_1(gameLayerManager); if (JThrowable.pending !== null) return null;
        nullGameCanvas!.setInitialized(true); if (JThrowable.pending !== null) return null;
        nullGameCanvas!.setTitle(NullGameCanvas.NO_GAME); if (JThrowable.pending !== null) return null;
        return nullGameCanvas;
    }
    

    jinit_NullGameCanvas_1(gameLayerManager: AllBinaryGameLayerManager | null): NullGameCanvas {
        if (JThrowable.pending !== null) return this;
        super.jinit_AllBinaryGameCanvas_5(NullCommandListener.NULL_COMMAND_LISTENER, gameLayerManager, NoHighScoresFactory.getInstance(), BasicBuildGameInitializerFactory.NULL_BASE_BUILD_GMAE_INITIALIZER_FACTORY, false);
        this.jfields_NullGameCanvas(); if (JThrowable.pending !== null) return this;
        super.setWait(1200); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    isGameOver(): bool {
        return false;
    }
    

    setRunning(running: bool): void {
        if (JThrowable.pending !== null) return;
        this.runningNull = running;
    }
    

    isRunning(): bool {
        return this.runningNull;
    }
    

    pause(): void {
        if (JThrowable.pending !== null) return;
        this.setPaused(true); if (JThrowable.pending !== null) return;
    }
    

    unPause(): void {
        if (JThrowable.pending !== null) return;
        this.setPaused(false); if (JThrowable.pending !== null) return;
    }
    

    initCommands(cmdListener: CommandListener | null): void {
        if (JThrowable.pending !== null) return;
        this.removeAllCommands(); if (JThrowable.pending !== null) return;
        this.setCommandListener(cmdListener); if (JThrowable.pending !== null) return;
    }
    

    buildGameInit(isProgress: bool): void {
    }
    

    draw(graphics: Graphics | null): void {
    }
    

    run(): void {
        if (JThrowable.pending !== null) return;
        do {
            jnn(this.logUtil).putF(jnn(this.commonStrings).START_RUNNABLE, this, jnn(this.commonStrings).RUN); if (JThrowable.pending !== null) break;
            jnn(this.logUtil).putF(jnn(this.commonStrings).END_RUNNABLE, this, jnn(this.commonStrings).RUN); if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, this.commonStrings!.RUN, e); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    getType(): i32 {
        return NullGameCanvas.TYPE;
    }
}

