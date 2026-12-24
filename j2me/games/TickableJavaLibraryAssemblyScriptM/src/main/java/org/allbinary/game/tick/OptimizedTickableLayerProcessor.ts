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
// package org.allbinary.game.tick
// import org.allbinary.game.layer.AllBinaryGameLayer
// import org.allbinary.layer.AllBinaryLayer
// import org.allbinary.layer.AllBinaryLayerManager
// import org.allbinary.layer.LayerProcessor

@global export class OptimizedTickableLayerProcessor extends LayerProcessor {

    jclassName(): string {
        return "org.allbinary.game.tick.OptimizedTickableLayerProcessor";
    }
    

    jinit_OptimizedTickableLayerProcessor_0(): OptimizedTickableLayerProcessor {
        if (JThrowable.pending !== null) return this;
        super.jinit_LayerProcessor_1(new OptimizedTickableLayerManager().jinit_OptimizedTickableLayerManager_0()); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    processAt(allBinaryLayerManager: AllBinaryLayerManager | null, layerInterface: AllBinaryLayer | null, index: i32): void {
        if (JThrowable.pending !== null) return;
        let tickableInterface: AllBinaryGameLayer | null = changetype<AllBinaryGameLayer | null>(layerInterface);
        tickableInterface!.processTick(allBinaryLayerManager); if (JThrowable.pending !== null) return;
    }
    

    isProcessorLayer(layerInterface: AllBinaryLayer | null): bool {
        if (JThrowable.pending !== null) return false;
        if (layerInterface!.implmentsTickableInterface()) { if (JThrowable.pending !== null) return false;
            return true;
        } else { if (JThrowable.pending !== null) return false;
            return false;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
}

