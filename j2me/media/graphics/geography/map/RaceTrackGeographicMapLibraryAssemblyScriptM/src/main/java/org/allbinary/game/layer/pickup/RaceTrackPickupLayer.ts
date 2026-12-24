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
// package org.allbinary.game.layer.pickup
// import org.allbinary.animation.NullAnimationFactory
// import org.allbinary.game.identification.BasicGroupFactory
// import org.allbinary.game.layer.AllBinaryTiledLayer
// import org.allbinary.game.multiplayer.layer.RemoteInfo
// import org.allbinary.game.view.TileLayerPositionIntoViewPosition
// import org.allbinary.graphics.PointFactory
// import org.allbinary.graphics.Rectangle
// import org.allbinary.layer.AllBinaryLayer
// import org.allbinary.view.ViewPosition
// import org.allbinary.view.event.ViewPositionEventHandler

@global export class RaceTrackPickupLayer extends PickupLayer {

    jclassName(): string {
        return "org.allbinary.game.layer.pickup.RaceTrackPickupLayer";
    }
    @lazy static readonly NAME: string | null = "RaceTrackPickupLayer";
    viewPositionEventHandler: ViewPositionEventHandler | null = null;

    jfields_RaceTrackPickupLayer(): void {
    this.viewPositionEventHandler = ViewPositionEventHandler.getInstance();
    }
    

    jinit_RaceTrackPickupLayer_0(): RaceTrackPickupLayer {
        if (JThrowable.pending !== null) return this;
        super.jinit_PickupLayer_7(RaceTrackPickupLayer.NAME, RemoteInfo.REMOTE_INFO, 0, CountedPickedUpLayerInterfaceFactory.NULL_COUNTED_PICKUP_LAYER_FACTORY, jnp<NullAnimationFactory | null>(NullAnimationFactory.getFactoryInstance()).getInstance1(0), new Rectangle().jinit_Rectangle_3(jnp<PointFactory | null>(PointFactory.getInstance()).ZERO_ZERO, 0, 0), new TileLayerPositionIntoViewPosition().jinit_TileLayerPositionIntoViewPosition_0());
        this.jfields_RaceTrackPickupLayer(); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    setTiledLayer(tiledLayer: AllBinaryTiledLayer | null): void {
        if (JThrowable.pending !== null) return;
        let viewPosition: TileLayerPositionIntoViewPosition | null = changetype<TileLayerPositionIntoViewPosition | null>(this.getViewPosition()); if (JThrowable.pending !== null) return;
        viewPosition!.setTiledLayer(tiledLayer); if (JThrowable.pending !== null) return;
        this.viewPositionEventHandler!.addListener(changetype<AllBinaryLayer | null>(this)); if (JThrowable.pending !== null) return;
    }
    

    setDestroyed(destroyed: bool): void {
        if (JThrowable.pending !== null) return;
        super.setDestroyed(destroyed); if (JThrowable.pending !== null) return;
        if (this.isDestroyed()) { if (JThrowable.pending !== null) return;
            this.viewPositionEventHandler!.removeListener(this); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
}

