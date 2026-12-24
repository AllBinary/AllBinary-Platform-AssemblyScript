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
// package org.allbinary.game.input
// import javax.microedition.lcdui.Canvas
// import org.allbinary.util.BasicArrayList
// import org.allbinary.logic.system.security.licensing.LockedFeatureNotificationUtil
// import org.allbinary.logic.system.security.licensing.LockedUtil
// import org.allbinary.canvas.Processor
// import org.allbinary.game.displayable.canvas.AllBinaryGameCanvas
// import org.allbinary.game.displayable.canvas.PreGameSelectorPaintable
// import org.allbinary.game.input.event.GameKeyEventHandler
// import org.allbinary.game.input.event.GameKeyEventUtil
// import org.allbinary.game.state.GameState
// import org.allbinary.layer.AllBinaryLayerManager
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.string.CommonStrings
// import org.allbinary.media.audio.SecondaryPlayerQueueFactory
// import org.allbinary.media.audio.SelectSound
// import org.allbinary.thread.ABRunnable
// import org.allbinary.thread.ThreadObjectUtil
// import org.allbinary.time.TimeDelayHelper

@global export class PreGameSelectionGameInputProcessor extends Processor implements GameInputProcessorInterface, PlayerGameInputCompositeInterface {

    jclassName(): string {
        return "org.allbinary.game.input.PreGameSelectionGameInputProcessor";
    }
    logUtil: LogUtil | null = null;
    gameCanvas: AllBinaryGameCanvas | null = null;
    preGameSelectorPaintable: PreGameSelectorPaintable | null = null;
    inputTimeHelper: TimeDelayHelper | null = null;
    nextGameState: GameState | null = null;
    playerGameInput: PlayerGameInput | null = null;
    lockedIndex: i32 = 0;
    abRunnable: ABRunnable | null = null;

    jfields_PreGameSelectionGameInputProcessor(): void {
    this.logUtil = LogUtil.getInstance();
    
    
    this.inputTimeHelper = new TimeDelayHelper().jinit_TimeDelayHelper_1(650);
    
    
    
    this.abRunnable = new PreGameSelectionRunnable().jwithOuter_PreGameSelectionRunnable(this).jinit_PreGameSelectionRunnable_1(this);
    }
    

    jinit_PreGameSelectionGameInputProcessor_4(gameCanvas: AllBinaryGameCanvas | null, preGameSelectorPaintable: PreGameSelectorPaintable | null, nextGameState: GameState | null, lockedIndex: i32): PreGameSelectionGameInputProcessor {
        if (JThrowable.pending !== null) return this;
        super.jinit_Processor_0();
        this.jfields_PreGameSelectionGameInputProcessor();
        this.gameCanvas = gameCanvas;
        this.preGameSelectorPaintable = preGameSelectorPaintable;
        this.nextGameState = nextGameState;
        { const jt = new GameInputProcessorComposite().jinit_GameInputProcessorComposite_2("Pre Game Selection", this); if (JThrowable.pending !== null) return this; this.playerGameInput = jt; }; if (JThrowable.pending !== null) return this;
        this.lockedIndex = lockedIndex;
        return this;
    }
    

    process(): void {
        if (JThrowable.pending !== null) return;
        jnp(this.getPlayerGameInput()).update(); if (JThrowable.pending !== null) return;
    }
    

    onInput(list: BasicArrayList | null): void {
        if (JThrowable.pending !== null) return;
        let size: i32 = list!.size(); if (JThrowable.pending !== null) return;
        for (let index: i32 = 0; index < size; index++) {
            let anyType: Object | null = list!.get(index); if (JThrowable.pending !== null) return;
            let key: i32 = GameKeyEventUtil.getKey(anyType); if (JThrowable.pending !== null) return;
            if (key == Canvas.LEFT || key == Canvas.RIGHT || key == Canvas.UP || key == Canvas.DOWN) {
                if (this.inputTimeHelper!.isTimeTNT()) { if (JThrowable.pending !== null) return;
                    jnp<PlayerQueue | null>(SecondaryPlayerQueueFactory.getInstance()).add(SelectSound.getInstance()); if (JThrowable.pending !== null) return;
                    jnp(jnp(this.getPreGameSelectorPaintable()).getPreGameSelectionForm()).processInputKey(key); if (JThrowable.pending !== null) return;
                    break;
                } if (JThrowable.pending !== null) return;
            } else if (key == Canvas.KEY_NUM0) {
                let selectedIndex: i32 = jnp<PreGameScrollSelectionForm | null>(this.preGameSelectorPaintable!.getPreGameSelectionForm()).getSelectedIndex(); if (JThrowable.pending !== null) return;
                if (selectedIndex < this.lockedIndex || !jnp<LockedUtil | null>(LockedUtil.getInstance()).isLocked()) { if (JThrowable.pending !== null) return;
                    if (!this.abRunnable!.isRunning()) { if (JThrowable.pending !== null) return;
                        this.abRunnable!.setRunning(true); if (JThrowable.pending !== null) return;
                        jnp<ThreadObjectUtil | null>(ThreadObjectUtil.getInstance()).processThread(this.abRunnable); if (JThrowable.pending !== null) return;
                    } if (JThrowable.pending !== null) return;
                    break;
                } else { if (JThrowable.pending !== null) return;
                    jnp<LockedFeatureNotificationUtil | null>(LockedFeatureNotificationUtil.getInstance()).fire(); if (JThrowable.pending !== null) return;
                } if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        list!.clear(); if (JThrowable.pending !== null) return;
    }
    

    getPreGameSelectorPaintable(): PreGameSelectorPaintable | null {
        return this.preGameSelectorPaintable;
    }
    

    processInput(layerManager: AllBinaryLayerManager | null): void {
    }
    

    initInputProcessors(): void {
    }
    

    getName(): string | null {
        if (JThrowable.pending !== null) return null;
        return this.toString();
    }
    

    getPlayerGameInput(): PlayerGameInput | null {
        return this.playerGameInput;
    }
}

@global export class PreGameSelectionRunnable extends ABRunnable {

    jclassName(): string {
        return "org.allbinary.game.input.PreGameSelectionRunnable";
    }
    jouter_PreGameSelectionRunnable: PreGameSelectionGameInputProcessor | null = null;
    jwithOuter_PreGameSelectionRunnable(outer: PreGameSelectionGameInputProcessor | null): PreGameSelectionRunnable {
        this.jouter_PreGameSelectionRunnable = outer;
        return this;
    }
    inputProcessor: PreGameSelectionGameInputProcessor | null = null;

    jfields_PreGameSelectionRunnable(): void {
        
    }
        

        jinit_PreGameSelectionRunnable_1(inputProcessor: PreGameSelectionGameInputProcessor | null): PreGameSelectionRunnable {
            if (JThrowable.pending !== null) return this;
            super.jinit_ABRunnable_0();
            this.jfields_PreGameSelectionRunnable();
            this.inputProcessor = inputProcessor;
            return this;
        }
        

        run(): void {
            if (JThrowable.pending !== null) return;
            do {
                this.setRunning(true); if (JThrowable.pending !== null) break;
                jnn(SecondaryPlayerQueueFactory.getInstance()).add(SelectSound.getInstance()); if (JThrowable.pending !== null) break;
                jnn(jnn(this.inputProcessor).gameCanvas).setGameState(jnn(this.inputProcessor).nextGameState); if (JThrowable.pending !== null) break;
                jnn(GameKeyEventHandler.getInstance()).removeListener(jnn(this.inputProcessor).getPlayerGameInput()); if (JThrowable.pending !== null) break;
                this.setRunning(false); if (JThrowable.pending !== null) break;
            } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
                let e: JException | null = changetype<JException | null>(JThrowable.take());
                this.setRunning(false); if (JThrowable.pending !== null) return;
                let logUtil: LogUtil | null = LogUtil.getInstance(); if (JThrowable.pending !== null) return;
                let commonStrings: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) return;
                logUtil!.put(commonStrings!.EXCEPTION, this, commonStrings!.RUN, e); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        }
}

