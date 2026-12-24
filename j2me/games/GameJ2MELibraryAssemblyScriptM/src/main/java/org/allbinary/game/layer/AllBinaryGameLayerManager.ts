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
// package org.allbinary.game.layer
// import org.allbinary.game.GameInfo
// import org.allbinary.game.input.NullPlayerGameInputComposite
// import org.allbinary.game.input.PlayerGameInputCompositeInterface
// import org.allbinary.graphics.ItemColorFactory
// import org.allbinary.graphics.color.BasicColor
// import org.allbinary.graphics.color.BasicColorFactory
// import org.allbinary.layer.AllBinaryLayerManager
// import org.allbinary.layer.LayerProcessor
// import org.allbinary.logic.NullUtil
// import org.allbinary.logic.math.SmallIntegerSingletonFactory
// import org.allbinary.util.BasicArrayList

@global export class AllBinaryGameLayerManager extends AllBinaryLayerManager {

    jclassName(): string {
        return "org.allbinary.game.layer.AllBinaryGameLayerManager";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (AllBinaryGameLayerManager.jclinitDone) return;
        const jsaved = JThrowable.take(); AllBinaryGameLayerManager.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        AllBinaryGameLayerManager.jclinitDone = true;
        AllBinaryGameLayerManager.jclinit_NULL_ALLBINARY_LAYER_MANAGER(); if (JThrowable.pending !== null) return;
        AllBinaryGameLayerManager.jclinit_ID(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_ALLBINARY_LAYER_MANAGER: Object | null = null;
    static get NULL_ALLBINARY_LAYER_MANAGER(): Object | null {
        AllBinaryGameLayerManager.jclinit();
        return AllBinaryGameLayerManager.jv_NULL_ALLBINARY_LAYER_MANAGER;
    }
    static set NULL_ALLBINARY_LAYER_MANAGER(value: Object | null) {
        AllBinaryGameLayerManager.jclinit();
        AllBinaryGameLayerManager.jv_NULL_ALLBINARY_LAYER_MANAGER = value;
    }
    static jclinit_NULL_ALLBINARY_LAYER_MANAGER(): void {
        AllBinaryGameLayerManager.jv_NULL_ALLBINARY_LAYER_MANAGER = jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT;
    }
    @lazy static jv_ID: JInteger | null = null;
    static get ID(): JInteger | null {
        AllBinaryGameLayerManager.jclinit();
        return AllBinaryGameLayerManager.jv_ID;
    }
    static set ID(value: JInteger | null) {
        AllBinaryGameLayerManager.jclinit();
        AllBinaryGameLayerManager.jv_ID = value;
    }
    static jclinit_ID(): void {
        AllBinaryGameLayerManager.jv_ID = jnp<SmallIntegerSingletonFactory | null>(SmallIntegerSingletonFactory.getInstance()).getAt(22);
    }
    backgroundBasicColor: BasicColor | null = null;
    foregroundBasicColor: BasicColor | null = null;
    gameInfo: GameInfo | null = null;
    playerGameInputCompositeInterface: PlayerGameInputCompositeInterface | null = null;

    jfields_AllBinaryGameLayerManager(): void {
    
    
    
    this.playerGameInputCompositeInterface = NullPlayerGameInputComposite.NULL_PLAYER_GAME_INPUT_COMPOSITE;
    }
    

    static getNullInstance(): AllBinaryGameLayerManager | null {
        if (JThrowable.pending !== null) return null;
        if (AllBinaryGameLayerManager.NULL_ALLBINARY_LAYER_MANAGER == changetype<Object | null>(jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT)) { if (JThrowable.pending !== null) return null;
            { const jt = new AllBinaryGameLayerManager().jinit_AllBinaryGameLayerManager_3(jnp<BasicColorFactory | null>(BasicColorFactory.getInstance()).BLACK, jnp<BasicColorFactory | null>(BasicColorFactory.getInstance()).WHITE, GameInfo.NONE); if (JThrowable.pending !== null) return null; AllBinaryGameLayerManager.NULL_ALLBINARY_LAYER_MANAGER = jt; }; if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return changetype<AllBinaryGameLayerManager | null>(AllBinaryGameLayerManager.NULL_ALLBINARY_LAYER_MANAGER);
    }
    

    jinit_AllBinaryGameLayerManager_3(backgroundBasicColor: BasicColor | null, foregroundBasicColor: BasicColor | null, gameInfo: GameInfo | null): AllBinaryGameLayerManager {
        if (JThrowable.pending !== null) return this;
        super.jinit_AllBinaryLayerManager_0();
        this.jfields_AllBinaryGameLayerManager();
        this.backgroundBasicColor = backgroundBasicColor;
        this.foregroundBasicColor = foregroundBasicColor;
        let itemColorFactory: ItemColorFactory | null = ItemColorFactory.getInstance(); if (JThrowable.pending !== null) return this;
        { const jo = itemColorFactory; const jt = this.backgroundBasicColor!.intValue(); if (JThrowable.pending !== null) return this; jo!.INVERT_PAINT = jt; }; if (JThrowable.pending !== null) return this;
        { const jo = itemColorFactory; const jt = this.foregroundBasicColor!.intValue(); if (JThrowable.pending !== null) return this; jo!.PAINT = jt; }; if (JThrowable.pending !== null) return this;
        this.gameInfo = gameInfo;
        return this;
    }
    

    getLayerManager(): AllBinaryLayerManager | null {
        return this;
    }
    

    init(): void {
    }
    

    getBackgroundBasicColor(): BasicColor | null {
        return this.backgroundBasicColor;
    }
    

    setBackgroundBasicColor(backgroundBasicColor: BasicColor | null): void {
        if (JThrowable.pending !== null) return;
        this.backgroundBasicColor = backgroundBasicColor;
        { const jt = this.backgroundBasicColor!.intValue(); if (JThrowable.pending !== null) return; jnp<ItemColorFactory | null>(ItemColorFactory.getInstance()).INVERT_PAINT = jt; }; if (JThrowable.pending !== null) return;
    }
    

    getForegroundBasicColor(): BasicColor | null {
        return this.foregroundBasicColor;
    }
    

    setForegroundBasicColor(foregroundBasicColor: BasicColor | null): void {
        if (JThrowable.pending !== null) return;
        this.foregroundBasicColor = foregroundBasicColor;
        { const jt = this.foregroundBasicColor!.intValue(); if (JThrowable.pending !== null) return; jnp<ItemColorFactory | null>(ItemColorFactory.getInstance()).PAINT = jt; }; if (JThrowable.pending !== null) return;
    }
    

    getGameInfo(): GameInfo | null {
        return this.gameInfo;
    }
    

    setGameInfo(gameInfo: GameInfo | null): void {
        if (JThrowable.pending !== null) return;
        this.gameInfo = gameInfo;
    }
    

    setLayerProcessorList(list: BasicArrayList | null): void {
        if (JThrowable.pending !== null) return;
        let layerProcessorInterfaceArray: StaticArray<LayerProcessor | null> | null = new StaticArray<LayerProcessor | null>(list!.size()); if (JThrowable.pending !== null) return;
        let size: i32 = layerProcessorInterfaceArray!.length;
        for (let index: i32 = 0; index < size; index++) {
            JArrays.put(layerProcessorInterfaceArray, index, changetype<LayerProcessor | null>(JArrays.get(list!.objectArray, index))); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        this.setLayerProcessorArray(layerProcessorInterfaceArray); if (JThrowable.pending !== null) return;
    }
    

    setPlayerGameInputCompositeInterface(playerGameInputCompositeInterface: PlayerGameInputCompositeInterface | null): void {
        if (JThrowable.pending !== null) return;
        this.playerGameInputCompositeInterface = playerGameInputCompositeInterface;
    }
    

    getPlayerGameInputCompositeInterface(): PlayerGameInputCompositeInterface | null {
        return this.playerGameInputCompositeInterface;
    }
}

