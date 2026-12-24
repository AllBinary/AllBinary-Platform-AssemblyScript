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
// import javax.microedition.lcdui.Graphics
// import org.allbinary.util.BasicArrayList
// import org.allbinary.game.configuration.feature.Features
// import org.allbinary.game.configuration.feature.InputFeatureFactory
// import org.allbinary.game.input.event.GameKeyEvent
// import org.allbinary.game.layer.AllBinaryGameLayerManager
// import org.allbinary.game.layer.AllBinaryTiledLayer
// import org.allbinary.graphics.displayable.DisplayInfoSingleton
// import org.allbinary.layer.AllBinaryLayerManager
// import org.allbinary.layer.event.ScrollMapEvent
// import org.allbinary.layer.event.ScrollMapEventHandler
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap
// import org.allbinary.util.BasicArrayListD

@global export class ScrollMapPlayerGameInput extends PlayerGameInput {

    jclassName(): string {
        return "org.allbinary.game.input.ScrollMapPlayerGameInput";
    }
    inputProcessorArray: StaticArray<GameInputProcessor | null> | null = null;
    border: i32 = 0;
    inputList: BasicArrayList | null = null;
    isSingleKeyProcessing: bool = false;
    geographicMapInterface: BasicGeographicMap | null = null;
    maxBottom: i32 = 0;
    maxRight: i32 = 0;
    scrollMapEvent: ScrollMapEvent | null = null;

    jfields_ScrollMapPlayerGameInput(): void {
    this.inputProcessorArray = new StaticArray<GameInputProcessor | null>(jnp<InputFactory | null>(InputFactory.getInstance()).MAX);
    this.border = 150;
    
    this.isSingleKeyProcessing = jnp<Features | null>(Features.getInstance()).isFeature(jnp<InputFeatureFactory | null>(InputFeatureFactory.getInstance()).SINGLE_KEY_REPEAT_PRESS) || jnp<Features | null>(Features.getInstance()).isFeature(jnp<InputFeatureFactory | null>(InputFeatureFactory.getInstance()).SINGLE_KEY_PRESS);
    
    this.maxBottom = 0;
    this.maxRight = 0;
    this.scrollMapEvent = new ScrollMapEvent().jinit_ScrollMapEvent_1(this);
    }
    

    jinit_ScrollMapPlayerGameInput_3(geographicMapInterface: BasicGeographicMap | null, list: BasicArrayList | null, playerInputId: i32): ScrollMapPlayerGameInput {
        if (JThrowable.pending !== null) return this;
        super.jinit_PlayerGameInput_3(list, new BasicArrayListD().jinit_BasicArrayListD_0(), playerInputId);
        this.jfields_ScrollMapPlayerGameInput(); if (JThrowable.pending !== null) return this;
        this.initInputProcessors(); if (JThrowable.pending !== null) return this;
        this.geographicMapInterface = geographicMapInterface;
        this.inputList = list;
        this.init(); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    move(dx: i32, dy: i32): void {
        if (JThrowable.pending !== null) return;
        let terrainTiledLayer: AllBinaryTiledLayer | null = this.geographicMapInterface!.getAllBinaryTiledLayer(); if (JThrowable.pending !== null) return;
        terrainTiledLayer!.moveDXY(-dx, -dy); if (JThrowable.pending !== null) return;
        this.scrollMapEvent!.setDxDy(-dx, -dy); if (JThrowable.pending !== null) return;
        jnp<ScrollMapEventHandler | null>(ScrollMapEventHandler.getInstance()).fireEvent(this.scrollMapEvent); if (JThrowable.pending !== null) return;
    }
    

    init(): void {
        if (JThrowable.pending !== null) return;
        { const jt = this.getSpecialHeight(); if (JThrowable.pending !== null) return; this.maxBottom = jt; }; if (JThrowable.pending !== null) return;
        { const jt = this.getSpecialWidth(); if (JThrowable.pending !== null) return; this.maxRight = jt; }; if (JThrowable.pending !== null) return;
    }
    

    scrollMiddleX(): void {
        if (JThrowable.pending !== null) return;
        let terrainTiledLayer: AllBinaryTiledLayer | null = this.geographicMapInterface!.getAllBinaryTiledLayer(); if (JThrowable.pending !== null) return;
        let displayInfo: DisplayInfoSingleton | null = DisplayInfoSingleton.getInstance(); if (JThrowable.pending !== null) return;
        this.move(-terrainTiledLayer!.getXP(), 0); if (JThrowable.pending !== null) return;
        if (terrainTiledLayer!.getWidth() < displayInfo!.getLastWidth()) { if (JThrowable.pending !== null) return;
            let diffX: i32 = ((displayInfo!.getLastWidth() - terrainTiledLayer!.getWidth()) >> 1); if (JThrowable.pending !== null) return;
            this.move(-diffX, 0); if (JThrowable.pending !== null) return;
        } else { if (JThrowable.pending !== null) return;
            let diffX: i32 = ((terrainTiledLayer!.getWidth() - displayInfo!.getLastWidth()) >> 1); if (JThrowable.pending !== null) return;
            this.move(diffX, 0); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    scrollY(anchor: i32): void {
        if (JThrowable.pending !== null) return;
        let terrainTiledLayer: AllBinaryTiledLayer | null = this.geographicMapInterface!.getAllBinaryTiledLayer(); if (JThrowable.pending !== null) return;
        let displayInfo: DisplayInfoSingleton | null = DisplayInfoSingleton.getInstance(); if (JThrowable.pending !== null) return;
        if (anchor == Graphics.TOP) {
            this.logUtil!.putF("Top", this, "scrollY"); if (JThrowable.pending !== null) return;
        } else if (anchor == Graphics.BOTTOM) {
            this.logUtil!.putF("Bottom", this, "scrollY"); if (JThrowable.pending !== null) return;
            let diffY: i32 = (terrainTiledLayer!.getHeight() - displayInfo!.getLastHeight()); if (JThrowable.pending !== null) return;
            this.move(0, diffY); if (JThrowable.pending !== null) return;
        } else if (anchor == Graphics.VCENTER) {
            this.logUtil!.putF("Center", this, "scrollY"); if (JThrowable.pending !== null) return;
            let diffY: i32 = (terrainTiledLayer!.getHeight() - displayInfo!.getLastHeight()) / 2; if (JThrowable.pending !== null) return;
            this.move(0, diffY); if (JThrowable.pending !== null) return;
        } else {
            { JThrowable.raise(new JException().jinit_JException_1("No Such Anchor Supported")); return; }
        } if (JThrowable.pending !== null) return;
    }
    

    up(): void {
        if (JThrowable.pending !== null) return;
        let y: i32 = jnp<AllBinaryTiledLayer | null>(this.geographicMapInterface!.getAllBinaryTiledLayer()).getYP() - 10; if (JThrowable.pending !== null) return;
        if (this.keepOnMapMinY(y)) { if (JThrowable.pending !== null) return;
            this.move(0, -10); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    down(): void {
        if (JThrowable.pending !== null) return;
        let y: i32 = -jnp<AllBinaryTiledLayer | null>(this.geographicMapInterface!.getAllBinaryTiledLayer()).getYP() + 10; if (JThrowable.pending !== null) return;
        if (this.keepOnMapMaxY(y)) { if (JThrowable.pending !== null) return;
            this.move(0, 10); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    right(): void {
        if (JThrowable.pending !== null) return;
        let x: i32 = jnp<AllBinaryTiledLayer | null>(this.geographicMapInterface!.getAllBinaryTiledLayer()).getYP() + 10; if (JThrowable.pending !== null) return;
        if (this.keepOnMapMinX(x)) { if (JThrowable.pending !== null) return;
            this.move(10, 0); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    left(): void {
        if (JThrowable.pending !== null) return;
        let x: i32 = -jnp<AllBinaryTiledLayer | null>(this.geographicMapInterface!.getAllBinaryTiledLayer()).getYP() - 10; if (JThrowable.pending !== null) return;
        if (this.keepOnMapMaxX(x)) { if (JThrowable.pending !== null) return;
            this.move(-10, 0); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    initInputProcessors(): void {
        if (JThrowable.pending !== null) return;
        JArrays.put(this.inputProcessorArray, Canvas.UP, new ScrollMapUpGameInputProcessor().jinit_ScrollMapUpGameInputProcessor_1(this)); if (JThrowable.pending !== null) return;
        JArrays.put(this.inputProcessorArray, Canvas.DOWN, new ScrollMapDownGameInputProcessor().jinit_ScrollMapDownGameInputProcessor_1(this)); if (JThrowable.pending !== null) return;
        JArrays.put(this.inputProcessorArray, Canvas.KEY_NUM9, new ScrollMapRightGameInputProcessor().jinit_ScrollMapRightGameInputProcessor_1(this)); if (JThrowable.pending !== null) return;
        JArrays.put(this.inputProcessorArray, Canvas.KEY_NUM7, new ScrollMapLeftGameInputProcessor().jinit_ScrollMapLeftGameInputProcessor_1(this)); if (JThrowable.pending !== null) return;
        GameInputProcessorUtil.init(this.inputProcessorArray); if (JThrowable.pending !== null) return;
    }
    

    processInputKey(key: i32): void {
        if (JThrowable.pending !== null) return;
        jnp(JArrays.get(this.inputProcessorArray, key)).processEvent(AllBinaryGameLayerManager.getNullInstance(), GameKeyEvent.NONE); if (JThrowable.pending !== null) return;
    }
    

    processInput(layerManager: AllBinaryLayerManager | null): void {
        if (JThrowable.pending !== null) return;
        do {
            let size: i32 = jnn(this.inputList).size(); if (JThrowable.pending !== null) break;
            let key: i32 = 0;
            for (let index: i32 = 0; index < size; index++) {
                let gameKeyEvent: GameKeyEvent | null = changetype<GameKeyEvent | null>(jnn(this.inputList).get(index)); if (JThrowable.pending !== null) break;
                { const jt = jnn(gameKeyEvent).getKey(); if (JThrowable.pending !== null) break; key = jt; }; if (JThrowable.pending !== null) break;
                this.processInputKey(key); if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
            if (this.isSingleKeyProcessing) {
                this.clear(); if (JThrowable.pending !== null) break;
            } else {
                this.update(); if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, this.gameInputStrings!.PROCESS_INPUT, e); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    getSpecialHeight(): i32 {
        if (JThrowable.pending !== null) return 0;
        let terrainTiledLayer: AllBinaryTiledLayer | null = this.geographicMapInterface!.getAllBinaryTiledLayer(); if (JThrowable.pending !== null) return 0;
        let displayInfo: DisplayInfoSingleton | null = DisplayInfoSingleton.getInstance(); if (JThrowable.pending !== null) return 0;
        if (terrainTiledLayer!.getHeight() > displayInfo!.getLastHeight()) { if (JThrowable.pending !== null) return 0;
            return terrainTiledLayer!.getHeight() - displayInfo!.getLastHeight();
        } else { if (JThrowable.pending !== null) return 0;
            return displayInfo!.getLastHeight() - terrainTiledLayer!.getHeight() + terrainTiledLayer!.getCellHeight();
        } if (JThrowable.pending !== null) return 0;
        return 0;
    }
    

    getSpecialWidth(): i32 {
        if (JThrowable.pending !== null) return 0;
        let terrainTiledLayer: AllBinaryTiledLayer | null = this.geographicMapInterface!.getAllBinaryTiledLayer(); if (JThrowable.pending !== null) return 0;
        let displayInfo: DisplayInfoSingleton | null = DisplayInfoSingleton.getInstance(); if (JThrowable.pending !== null) return 0;
        if (terrainTiledLayer!.getWidth() > displayInfo!.getLastWidth()) { if (JThrowable.pending !== null) return 0;
            return terrainTiledLayer!.getWidth() - displayInfo!.getLastWidth();
        } else { if (JThrowable.pending !== null) return 0;
            return displayInfo!.getLastWidth() - terrainTiledLayer!.getWidth() + terrainTiledLayer!.getCellWidth();
        } if (JThrowable.pending !== null) return 0;
        return 0;
    }
    

    keepOnMapMaxY(newY: i32): bool {
        if (JThrowable.pending !== null) return false;
        let y: i32 = jnp<AllBinaryTiledLayer | null>(this.geographicMapInterface!.getAllBinaryTiledLayer()).getYP(); if (JThrowable.pending !== null) return false;
        if (y > this.maxBottom + this.border) {
            return false;
        } else {
            return true;
        }
        return false;
    }
    

    keepOnMapMinY(newY: i32): bool {
        if (JThrowable.pending !== null) return false;
        let y: i32 = jnp<AllBinaryTiledLayer | null>(this.geographicMapInterface!.getAllBinaryTiledLayer()).getYP(); if (JThrowable.pending !== null) return false;
        if (y < -this.border) {
            return false;
        } else {
            return true;
        }
        return false;
    }
    

    keepOnMapMaxX(newX: i32): bool {
        if (JThrowable.pending !== null) return false;
        let x: i32 = jnp<AllBinaryTiledLayer | null>(this.geographicMapInterface!.getAllBinaryTiledLayer()).getXP(); if (JThrowable.pending !== null) return false;
        if (x < -this.maxRight - this.border) {
            return false;
        } else {
            return true;
        }
        return false;
    }
    

    keepOnMapMinX(newX: i32): bool {
        if (JThrowable.pending !== null) return false;
        let x: i32 = jnp<AllBinaryTiledLayer | null>(this.geographicMapInterface!.getAllBinaryTiledLayer()).getXP(); if (JThrowable.pending !== null) return false;
        if (x > this.border) {
            return false;
        } else {
            return true;
        }
        return false;
    }
}

