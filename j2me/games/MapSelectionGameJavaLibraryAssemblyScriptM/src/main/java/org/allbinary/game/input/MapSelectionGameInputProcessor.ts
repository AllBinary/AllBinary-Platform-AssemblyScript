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
// import org.allbinary.layer.AllBinaryLayerManager
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.string.CommonStrings
// import org.allbinary.media.audio.SecondaryPlayerQueueFactory
// import org.allbinary.media.audio.SelectSound
// import org.allbinary.media.graphics.geography.map.racetrack.MultiLevelRaceTrackGeographicMapInterfaceFactoryInterface
// import org.allbinary.thread.ABRunnable
// import org.allbinary.thread.ThreadObjectUtil
// import org.allbinary.time.TimeDelayHelper

@global export class MapSelectionGameInputProcessor extends Processor implements GameInputProcessorInterface, PlayerGameInputCompositeInterface {

    jclassName(): string {
        return "org.allbinary.game.input.MapSelectionGameInputProcessor";
    }
    logUtil: LogUtil | null = null;
    gameCanvas: AllBinaryGameCanvas | null = null;
    raceTrackGeographicMapInterfaceFactoryInterface: MultiLevelRaceTrackGeographicMapInterfaceFactoryInterface | null = null;
    preGameSelectorPaintable: PreGameSelectorPaintable | null = null;
    inputTimeHelper: TimeDelayHelper | null = null;
    playerGameInput: PlayerGameInput | null = null;
    lockedIndex: i32 = 0;
    abRunnable: ABRunnable | null = null;

    jfields_MapSelectionGameInputProcessor(): void {
    this.logUtil = LogUtil.getInstance();
    
    
    
    this.inputTimeHelper = new TimeDelayHelper().jinit_TimeDelayHelper_1(650);
    
    
    this.abRunnable = new MapSelectionRunnable().jwithOuter_MapSelectionRunnable(this).jinit_MapSelectionRunnable_1(this);
    }
    

    jinit_MapSelectionGameInputProcessor_4(gameCanvas: AllBinaryGameCanvas | null, raceTrackGeographicMapInterfaceFactoryInterface: MultiLevelRaceTrackGeographicMapInterfaceFactoryInterface | null, mapSelectorPaintable: PreGameSelectorPaintable | null, lockedIndex: i32): MapSelectionGameInputProcessor {
        if (JThrowable.pending !== null) return this;
        super.jinit_Processor_0();
        this.jfields_MapSelectionGameInputProcessor();
        this.gameCanvas = gameCanvas;
        this.raceTrackGeographicMapInterfaceFactoryInterface = raceTrackGeographicMapInterfaceFactoryInterface;
        this.preGameSelectorPaintable = mapSelectorPaintable;
        { const jt = new GameInputProcessorComposite().jinit_GameInputProcessorComposite_2("Map Selection", this); if (JThrowable.pending !== null) return this; this.playerGameInput = jt; }; if (JThrowable.pending !== null) return this;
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
                    jnp<PreGameScrollSelectionForm | null>(this.preGameSelectorPaintable!.getPreGameSelectionForm()).processInputKey(key); if (JThrowable.pending !== null) return;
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
            list!.clear(); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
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

@global export class MapSelectionRunnable extends ABRunnable {

    jclassName(): string {
        return "org.allbinary.game.input.MapSelectionRunnable";
    }
    jouter_MapSelectionRunnable: MapSelectionGameInputProcessor | null = null;
    jwithOuter_MapSelectionRunnable(outer: MapSelectionGameInputProcessor | null): MapSelectionRunnable {
        this.jouter_MapSelectionRunnable = outer;
        return this;
    }
    inputProcessor: MapSelectionGameInputProcessor | null = null;

    jfields_MapSelectionRunnable(): void {
        
    }
        

        jinit_MapSelectionRunnable_1(inputProcessor: MapSelectionGameInputProcessor | null): MapSelectionRunnable {
            if (JThrowable.pending !== null) return this;
            super.jinit_ABRunnable_0();
            this.jfields_MapSelectionRunnable();
            this.inputProcessor = inputProcessor;
            return this;
        }
        

        run(): void {
            if (JThrowable.pending !== null) return;
            do {
                this.setRunning(true); if (JThrowable.pending !== null) break;
                jnn(SecondaryPlayerQueueFactory.getInstance()).add(SelectSound.getInstance()); if (JThrowable.pending !== null) break;
                let track: i32 = jnn(jnn(jnn(this.inputProcessor).preGameSelectorPaintable).getPreGameSelectionForm()).getSelectedIndex() + 1; if (JThrowable.pending !== null) break;
                let wave: i32 = jnn(jnn(this.inputProcessor).raceTrackGeographicMapInterfaceFactoryInterface).getFirstWaveWithTrack(track); if (JThrowable.pending !== null) break;
                jnn(jnn(jnn(jnn(this.inputProcessor).gameCanvas).getLayerManager()).getGameInfo()).setCurrentLevel(wave); if (JThrowable.pending !== null) break;
                jnn(jnn(this.inputProcessor).gameCanvas).buildGameInit(false); if (JThrowable.pending !== null) break;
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

