/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2003 AllBinary 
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
// import javax.microedition.lcdui.Graphics
// import org.allbinary.animation.Animation
// import org.allbinary.graphics.GPoint
// import org.allbinary.graphics.color.BasicColor
// import org.allbinary.graphics.color.BasicColorFactory
// import org.allbinary.graphics.displayable.CanvasStrings
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap
// import org.allbinary.media.graphics.geography.map.GeographicMapCellHistory
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.media.graphics.geography.map.GeographicMapCompositeInterface
// import org.allbinary.media.graphics.geography.map.SimpleGeographicMapCellPositionFactory
// import org.allbinary.util.BasicArrayList

@global export class PathAnimation extends Animation {

    jclassName(): string {
        return "org.allbinary.game.layer.PathAnimation";
    }
    logUtil: LogUtil | null = null;
    linePathAnimation: LinePathAnimation | null = null;
    pathFindingLayer: PathFindingLayerInterface | null = null;
    allBinaryGameLayerManagerP: AllBinaryGameLayerManager | null = null;
    startColor: BasicColor | null = null;
    middleColor: BasicColor | null = null;
    endColor: BasicColor | null = null;

    jfields_PathAnimation(): void {
    this.logUtil = LogUtil.getInstance();
    
    
    this.allBinaryGameLayerManagerP = AllBinaryGameLayerManager.getNullInstance();
    this.startColor = jnp<BasicColorFactory | null>(BasicColorFactory.getInstance()).RED;
    this.middleColor = jnp<BasicColorFactory | null>(BasicColorFactory.getInstance()).BLUE;
    this.endColor = jnp<BasicColorFactory | null>(BasicColorFactory.getInstance()).GREEN;
    }
    

    jinit_PathAnimation_2(pathFindingLayer: PathFindingLayerInterface | null, linePathAnimation: LinePathAnimation | null): PathAnimation {
        if (JThrowable.pending !== null) return this;
        super.jinit_Animation_0();
        this.jfields_PathAnimation();
        this.pathFindingLayer = pathFindingLayer;
        this.linePathAnimation = linePathAnimation;
        return this;
    }
    

    setAllBinaryGameLayerManager(allBinaryGameLayerManager: AllBinaryGameLayerManager | null): void {
        if (JThrowable.pending !== null) return;
        this.allBinaryGameLayerManagerP = allBinaryGameLayerManager;
    }
    

    nextFrame(): void {
    }
    

    paintXY(graphics: Graphics | null, x: i32, y: i32): void {
        if (JThrowable.pending !== null) return;
        do {
            let waypointBehaviorBase: WaypointBehaviorBase | null = jnn(this.pathFindingLayer).getWaypointBehavior(); if (JThrowable.pending !== null) break;
            if (waypointBehaviorBase != null) {
                let geographicMapCellHistory: GeographicMapCellHistory | null = jnn(waypointBehaviorBase).getCurrentGeographicMapCellHistory(); if (JThrowable.pending !== null) break;
                let list: BasicArrayList | null = jnn(geographicMapCellHistory).getTracked(); if (JThrowable.pending !== null) break;
                let size: i32 = jnn(list).size(); if (JThrowable.pending !== null) break;
                if (size > 0) {
                    let geographicMapCompositeInterface: GeographicMapCompositeInterface | null = changetype<GeographicMapCompositeInterface | null>(this.allBinaryGameLayerManagerP);
                    let geographicMapInterface: BasicGeographicMap | null = JArrays.getn(jnn(geographicMapCompositeInterface).getGeographicMapInterface(), 0); if (JThrowable.pending !== null) break;
                    let tiledLayer: AllBinaryTiledLayer | null = jnn(geographicMapInterface).getAllBinaryTiledLayer(); if (JThrowable.pending !== null) break;
                    let geographicMapCellPosition: GeographicMapCellPosition | null = SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION; if (JThrowable.pending !== null) break;
                    let nextPoint: GPoint | null = null;
                    let point: GPoint | null = null;
                    let start: i32 = size - 2;
                    for (let index: i32 = 0; index < size - 1; index++) {
                        if (index == start) {
                            this.setBasicColorP(this.startColor); if (JThrowable.pending !== null) break;
                            { const jarg1 = graphics; const jarg2 = this.getBasicColorP(); const jarg3 = this.getColor(); if (JThrowable.pending !== null) break; jnn(this.basicSetColorUtil).setBasicColorP3(jarg1, jarg2, jarg3); } if (JThrowable.pending !== null) break;
                        } else if (jnn(geographicMapCellHistory).isVisited(geographicMapCellPosition)) { if (JThrowable.pending !== null) break;
                            this.setBasicColorP(this.endColor); if (JThrowable.pending !== null) break;
                            { const jarg1 = graphics; const jarg2 = this.getBasicColorP(); const jarg3 = this.getColor(); if (JThrowable.pending !== null) break; jnn(this.basicSetColorUtil).setBasicColorP3(jarg1, jarg2, jarg3); } if (JThrowable.pending !== null) break;
                        } else { if (JThrowable.pending !== null) break;
                            this.setBasicColorP(this.middleColor); if (JThrowable.pending !== null) break;
                            { const jarg1 = graphics; const jarg2 = this.getBasicColorP(); const jarg3 = this.getColor(); if (JThrowable.pending !== null) break; jnn(this.basicSetColorUtil).setBasicColorP3(jarg1, jarg2, jarg3); } if (JThrowable.pending !== null) break;
                        } if (JThrowable.pending !== null) break;
                        { const jt = changetype<GeographicMapCellPosition | null>(jnn(list).get(index)); if (JThrowable.pending !== null) break; geographicMapCellPosition = jt; }; if (JThrowable.pending !== null) break;
                        { const jt = jnn(geographicMapCellPosition).getMidPoint(); if (JThrowable.pending !== null) break; point = jt; }; if (JThrowable.pending !== null) break;
                        { const jt = changetype<GeographicMapCellPosition | null>(jnn(list).get(index + 1)); if (JThrowable.pending !== null) break; geographicMapCellPosition = jt; }; if (JThrowable.pending !== null) break;
                        { const jt = jnn(geographicMapCellPosition).getMidPoint(); if (JThrowable.pending !== null) break; nextPoint = jt; }; if (JThrowable.pending !== null) break;
                        jnn(this.linePathAnimation).paint(graphics, point, nextPoint, tiledLayer); if (JThrowable.pending !== null) break;
                    } if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.putF("Cleared Target", this, jnp<CanvasStrings | null>(CanvasStrings.getInstance()).PAINT); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
}

