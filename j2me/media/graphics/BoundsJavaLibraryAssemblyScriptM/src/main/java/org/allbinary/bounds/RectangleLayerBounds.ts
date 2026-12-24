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
// package org.allbinary.bounds
// import org.allbinary.graphics.Rectangle

@global export class RectangleLayerBounds extends LayerBounds {

    jclassName(): string {
        return "org.allbinary.bounds.RectangleLayerBounds";
    }
    

    jinit_RectangleLayerBounds_1(rectangle: Rectangle | null): RectangleLayerBounds {
        if (JThrowable.pending !== null) return this;
        super.jinit_LayerBounds_1(rectangle);
        return this;
    }
    

    visit(boundsVisitorInterface: BoundsVisitorInterface | null): void {
        if (JThrowable.pending !== null) return;
        if (boundsVisitorInterface!.getX() > this.rectangle!.getMaxX()) { if (JThrowable.pending !== null) return;
            boundsVisitorInterface!.maxX(); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        if (boundsVisitorInterface!.getY() > this.rectangle!.getMaxY()) { if (JThrowable.pending !== null) return;
            boundsVisitorInterface!.maxY(); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        if (boundsVisitorInterface!.getX() < jnp(this.rectangle!.getPoint()).getX()) { if (JThrowable.pending !== null) return;
            boundsVisitorInterface!.minX(); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        if (boundsVisitorInterface!.getY() < jnp(this.rectangle!.getPoint()).getY()) { if (JThrowable.pending !== null) return;
            boundsVisitorInterface!.minY(); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
}

