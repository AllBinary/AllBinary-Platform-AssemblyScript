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
// package org.allbinary.game.combat.canvas
// import javax.microedition.lcdui.CommandListener
// import org.allbinary.game.combat.destroy.DestroyedLayerProcessor
// import org.allbinary.game.combat.destroy.event.DestroyEventCircularStaticPool
// import org.allbinary.game.combat.destroy.event.DestroyedEventHandler
// import org.allbinary.game.configuration.feature.Features
// import org.allbinary.game.configuration.feature.GameFeatureFactory
// import org.allbinary.game.displayable.canvas.AllBinaryGameCanvas
// import org.allbinary.game.init.BasicBuildGameInitializerFactory
// import org.allbinary.game.layer.AllBinaryGameLayerManager
// import org.allbinary.game.layer.drop.DropLayerProcessor
// import org.allbinary.game.layer.identification.GroupLayerManagerListener
// import org.allbinary.game.score.HighScoresFactoryInterface
// import org.allbinary.graphics.canvas.transition.progress.ProgressCanvasFactory
// import org.allbinary.layer.BasicLayerProcessor
// import org.allbinary.logic.system.security.licensing.AbeClientInformationInterface

@global export class CombatGameCanvas extends AllBinaryGameCanvas {

    jclassName(): string {
        return "org.allbinary.game.combat.canvas.CombatGameCanvas";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (CombatGameCanvas.jclinitDone) return;
        const jsaved = JThrowable.take(); CombatGameCanvas.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        CombatGameCanvas.jclinitDone = true;
        CombatGameCanvas.jclinit_basicLayerProcessor(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_basicLayerProcessor: StaticArray<BasicLayerProcessor | null> | null = null;
    static get basicLayerProcessor(): StaticArray<BasicLayerProcessor | null> | null {
        CombatGameCanvas.jclinit();
        return CombatGameCanvas.jv_basicLayerProcessor;
    }
    static set basicLayerProcessor(value: StaticArray<BasicLayerProcessor | null> | null) {
        CombatGameCanvas.jclinit();
        CombatGameCanvas.jv_basicLayerProcessor = value;
    }
    static jclinit_basicLayerProcessor(): void {
        CombatGameCanvas.jv_basicLayerProcessor = new StaticArray<BasicLayerProcessor | null>(0);
    }
    

    jinit_CombatGameCanvas_5(cmdListener: CommandListener | null, gameLayerManager: AllBinaryGameLayerManager | null, highScoresFactoryInterface: HighScoresFactoryInterface | null, gameInitializationInterfaceFactoryInterface: BasicBuildGameInitializerFactory | null, buffered: bool): CombatGameCanvas {
        if (JThrowable.pending !== null) return this;
        super.jinit_AllBinaryGameCanvas_5(cmdListener, gameLayerManager, highScoresFactoryInterface, gameInitializationInterfaceFactoryInterface, buffered);
        return this;
    }
    

    CombatGameCanvas_init(): void {
        if (JThrowable.pending !== null) return;
        jnp<DestroyEventCircularStaticPool | null>(DestroyEventCircularStaticPool.getInstance()).init(this); if (JThrowable.pending !== null) return;
        jnp(ProgressCanvasFactory.getInstance()).addNormalPortion(50, "Destroy Events"); if (JThrowable.pending !== null) return;
    }
    

    initApp(abeClientInformation: AbeClientInformationInterface | null): void {
        if (JThrowable.pending !== null) return;
        this.CombatGameCanvas_init(); if (JThrowable.pending !== null) return;
        super.initApp(abeClientInformation); if (JThrowable.pending !== null) return;
    }
    

    initConfigurablePortion(portion: i32): void {
        if (JThrowable.pending !== null) return;
        DestroyedLayerProcessor.init(); if (JThrowable.pending !== null) return;
        jnp(ProgressCanvasFactory.getInstance()).addNormalPortion(portion, "Basic Processors"); if (JThrowable.pending !== null) return;
        let features: Features | null = Features.getInstance(); if (JThrowable.pending !== null) return;
        let gameFeatureFactory: GameFeatureFactory | null = GameFeatureFactory.getInstance(); if (JThrowable.pending !== null) return;
        if (features!.isFeature(gameFeatureFactory!.DROPPED_ITEMS) && features!.isFeature(gameFeatureFactory!.DROPPED_ITEMS_FROM_DEATH)) { if (JThrowable.pending !== null) return;
            CombatGameCanvas.basicLayerProcessor = new StaticArray<BasicLayerProcessor | null>(2);
            JArrays.put(CombatGameCanvas.basicLayerProcessor, 0, DestroyedLayerProcessor.getInstance()); if (JThrowable.pending !== null) return;
            JArrays.put(CombatGameCanvas.basicLayerProcessor, 1, DropLayerProcessor.getInstance()); if (JThrowable.pending !== null) return;
        } else { if (JThrowable.pending !== null) return;
            CombatGameCanvas.basicLayerProcessor = new StaticArray<BasicLayerProcessor | null>(1);
            JArrays.put(CombatGameCanvas.basicLayerProcessor, 0, DestroyedLayerProcessor.getInstance()); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    processPlayingGame(): void {
        if (JThrowable.pending !== null) return;
        super.processPlayingGame(); if (JThrowable.pending !== null) return;
        for (let index: i32 = CombatGameCanvas.basicLayerProcessor!.length; --index >= 0; ) {
            jnp(JArrays.get(CombatGameCanvas.basicLayerProcessor, index)).process(this.gameLayerManager); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    cleanupGame(): void {
        if (JThrowable.pending !== null) return;
        super.cleanupGame(); if (JThrowable.pending !== null) return;
        for (let index: i32 = CombatGameCanvas.basicLayerProcessor!.length; --index >= 0; ) {
            jnp(jnp(JArrays.get(CombatGameCanvas.basicLayerProcessor, index)).getList()).clear(); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        jnp<GroupLayerManagerListener | null>(GroupLayerManagerListener.getInstance()).clear(); if (JThrowable.pending !== null) return;
        jnp<GroupLayerManagerListener | null>(GroupLayerManagerListener.getInstance()).log(); if (JThrowable.pending !== null) return;
        jnp<DestroyedEventHandler | null>(DestroyedEventHandler.getInstance()).removeAllListeners(); if (JThrowable.pending !== null) return;
        this.cleanupManager(); if (JThrowable.pending !== null) return;
    }
    

    cleanupManager(): void {
        if (JThrowable.pending !== null) return;
        this.gameLayerManager!.cleanup(); if (JThrowable.pending !== null) return;
    }
}

