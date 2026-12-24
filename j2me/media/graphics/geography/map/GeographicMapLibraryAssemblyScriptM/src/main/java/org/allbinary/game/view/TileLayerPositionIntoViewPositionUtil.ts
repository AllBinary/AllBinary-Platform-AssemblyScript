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
// package org.allbinary.game.view
// import org.allbinary.game.view.TileLayerPositionIntoViewPosition
// import org.allbinary.game.displayable.canvas.AllBinaryGameCanvas
// import org.allbinary.game.layer.AllBinaryTiledLayer
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap
// import org.allbinary.media.graphics.geography.map.GeographicMapCompositeInterface

@global export class TileLayerPositionIntoViewPositionUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.game.view.TileLayerPositionIntoViewPositionUtil";
    }

    jinit_TileLayerPositionIntoViewPositionUtil_0(): TileLayerPositionIntoViewPositionUtil {
        super.jinit_JObject_0();
        return this;
    }
    

    static init(gameCanvasInterface: AllBinaryGameCanvas | null, viewPosition: TileLayerPositionIntoViewPosition | null): void {
        if (JThrowable.pending !== null) return;
        let geographicMapCompositeInterface: GeographicMapCompositeInterface | null = changetype<GeographicMapCompositeInterface | null>(gameCanvasInterface!.getLayerManager()); if (JThrowable.pending !== null) return;
        let geographicMapInterface: BasicGeographicMap | null = JArrays.get(geographicMapCompositeInterface!.getGeographicMapInterface(), 0); if (JThrowable.pending !== null) return;
        let tiledLayer: AllBinaryTiledLayer | null = geographicMapInterface!.getAllBinaryTiledLayer(); if (JThrowable.pending !== null) return;
        viewPosition!.setTiledLayer(tiledLayer); if (JThrowable.pending !== null) return;
    }
}

