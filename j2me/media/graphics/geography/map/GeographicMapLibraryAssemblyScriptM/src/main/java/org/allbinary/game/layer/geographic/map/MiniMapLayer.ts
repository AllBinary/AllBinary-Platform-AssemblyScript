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
// package org.allbinary.game.layer.geographic.map
// import javax.microedition.lcdui.Graphics
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD
// import org.allbinary.logic.communication.log.ForcedLogUtil
// import org.allbinary.animation.vector.CircleFilledAnimation
// import org.allbinary.game.layer.AllBinaryTiledLayer
// import org.allbinary.graphics.GPoint
// import org.allbinary.graphics.PointFactory
// import org.allbinary.graphics.Rectangle
// import org.allbinary.graphics.color.BasicColor
// import org.allbinary.graphics.color.BasicColorFactory
// import org.allbinary.graphics.color.ColorCompositeInterface
// import org.allbinary.layer.AllBinaryLayer
// import org.allbinary.logic.util.event.AllBinaryEventObject
// import org.allbinary.logic.util.event.EventStrings
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap
// import org.allbinary.media.graphics.geography.map.BasicGeographicMapCellPositionFactory
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.media.graphics.geography.map.event.GeographicMapCellPositionEvent
// import org.allbinary.media.graphics.geography.map.event.GeographicMapCellPositionEventHandler
// import org.allbinary.media.graphics.geography.map.event.GeographicMapCellPositionEventListenerInterface
// import org.allbinary.view.ViewPositionBase

@global export class MiniMapLayer extends AllBinaryLayer implements GeographicMapCellPositionEventListenerInterface {

    jclassName(): string {
        return "org.allbinary.game.layer.geographic.map.MiniMapLayer";
    }
    allBinaryTiledLayer: AllBinaryTiledLayer | null = null;
    geographicMapCellPositionFactory: BasicGeographicMapCellPositionFactory | null = null;
    list: BasicArrayList | null = null;
    basicColorList: BasicArrayList | null = null;
    positionList: BasicArrayList | null = null;
    animationInterface: CircleFilledAnimation | null = null;

    jfields_MiniMapLayer(): void {
    
    
    
    
    
    
    }
    

    jinit_MiniMapLayer_2(geographicMapInterface: BasicGeographicMap | null, viewPosition: ViewPositionBase | null): MiniMapLayer {
        if (JThrowable.pending !== null) return this;
        super.jinit_AllBinaryLayer_3(jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING, new Rectangle().jinit_Rectangle_3(jnp<PointFactory | null>(PointFactory.getInstance()).createXY(0, viewPosition!.getY()), jnp<AllBinaryTiledLayer | null>(geographicMapInterface!.getAllBinaryTiledLayer()).getWidth(), jnp<AllBinaryTiledLayer | null>(geographicMapInterface!.getAllBinaryTiledLayer()).getHeight()), viewPosition);
        this.jfields_MiniMapLayer(); if (JThrowable.pending !== null) return this;
        { const jt = geographicMapInterface!.getAllBinaryTiledLayer(); if (JThrowable.pending !== null) return this; this.allBinaryTiledLayer = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = geographicMapInterface!.getGeographicMapCellPositionFactory(); if (JThrowable.pending !== null) return this; this.geographicMapCellPositionFactory = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = new CircleFilledAnimation().jinit_CircleFilledAnimation_3(this.allBinaryTiledLayer!.getCellWidth(), this.allBinaryTiledLayer!.getCellHeight(), jnp<BasicColorFactory | null>(BasicColorFactory.getInstance()).WHITE); if (JThrowable.pending !== null) return this; this.animationInterface = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) return this; this.list = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) return this; this.basicColorList = jt; }; if (JThrowable.pending !== null) return this;
        { const jt = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) return this; this.positionList = jt; }; if (JThrowable.pending !== null) return this;
        jnp<GeographicMapCellPositionEventHandler | null>(GeographicMapCellPositionEventHandler.getInstance()).addListener(this); if (JThrowable.pending !== null) return this;
        this.init(); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    init(): void {
        if (JThrowable.pending !== null) return;
        this.allBinaryTiledLayer!.setPosition(this.x, this.y, this.z); if (JThrowable.pending !== null) return;
    }
    

    onEvent(eventObject: AllBinaryEventObject | null): void {
        if (JThrowable.pending !== null) return;
        ForcedLogUtil.log(jnp<EventStrings | null>(EventStrings.getInstance()).PERFORMANCE_MESSAGE, this); if (JThrowable.pending !== null) return;
    }
    

    onRemoveGeographicMapCellPositionEvent(geographicMapCellPositionEvent: GeographicMapCellPositionEvent | null): void {
        if (JThrowable.pending !== null) return;
        let colorCompositeInterface: ColorCompositeInterface | null = changetype<ColorCompositeInterface | null>(geographicMapCellPositionEvent!.getSource()); if (JThrowable.pending !== null) return;
        let index: i32 = this.list!.indexOf(colorCompositeInterface); if (JThrowable.pending !== null) return;
        if (index >= 0) {
            this.list!.removeAt(index); if (JThrowable.pending !== null) return;
            this.basicColorList!.removeAt(index); if (JThrowable.pending !== null) return;
            this.positionList!.removeAt(index); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    onGeographicMapCellPositionEvent(geographicMapCellPositionEvent: GeographicMapCellPositionEvent | null): void {
        if (JThrowable.pending !== null) return;
        let colorCompositeInterface: ColorCompositeInterface | null = changetype<ColorCompositeInterface | null>(geographicMapCellPositionEvent!.getSource()); if (JThrowable.pending !== null) return;
        let layerIndex: i32 = -1;
        let size: i32 = this.list!.size(); if (JThrowable.pending !== null) return;
        let nextColorCompositeInterface: ColorCompositeInterface | null = null;
        for (let index: i32 = 0; index < size; index++) {
            { const jt = changetype<ColorCompositeInterface | null>(this.list!.get(index)); if (JThrowable.pending !== null) return; nextColorCompositeInterface = jt; }; if (JThrowable.pending !== null) return;
            if (nextColorCompositeInterface == colorCompositeInterface) {
                layerIndex = index;
                break;
            }
        } if (JThrowable.pending !== null) return;
        let geographicMapCellPosition: GeographicMapCellPosition | null = this.geographicMapCellPositionFactory!.getInstance1(geographicMapCellPositionEvent!.getGeographicMapCellPosition()); if (JThrowable.pending !== null) return;
        let point: GPoint | null = geographicMapCellPosition!.getPoint(); if (JThrowable.pending !== null) return;
        if (layerIndex == -1) {
            this.list!.add(colorCompositeInterface); if (JThrowable.pending !== null) return;
            let basicColor: BasicColor | null = colorCompositeInterface!.getBasicColorP(); if (JThrowable.pending !== null) return;
            this.basicColorList!.add(basicColor); if (JThrowable.pending !== null) return;
            this.positionList!.add(point); if (JThrowable.pending !== null) return;
            { const jt = this.basicColorList!.size() - 1; if (JThrowable.pending !== null) return; layerIndex = jt; }; if (JThrowable.pending !== null) return;
        } else {
            this.positionList!.set(layerIndex, point); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    paintDots(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        let localPositionList: BasicArrayList | null = this.positionList;
        let localBasicColorList: BasicArrayList | null = this.basicColorList;
        let length: i32 = localPositionList!.size(); if (JThrowable.pending !== null) return;
        let point: GPoint | null = null;
        let basicColor: BasicColor | null = null;
        for (let index: i32 = length; --index >= 0; ) {
            { const jt = changetype<GPoint | null>(localPositionList!.get(index)); if (JThrowable.pending !== null) return; point = jt; }; if (JThrowable.pending !== null) return;
            { const jt = changetype<BasicColor | null>(localBasicColorList!.get(index)); if (JThrowable.pending !== null) return; basicColor = jt; }; if (JThrowable.pending !== null) return;
            graphics!.setColor(basicColor!.intValue()); if (JThrowable.pending !== null) return;
            this.animationInterface!.setBasicColorP(basicColor); if (JThrowable.pending !== null) return;
            this.animationInterface!.paintXY(graphics, point!.getX() + this.x, point!.getY() + this.y); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    paint(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        this.allBinaryTiledLayer!.paint(graphics); if (JThrowable.pending !== null) return;
        this.paintDots(graphics); if (JThrowable.pending !== null) return;
    }
}

