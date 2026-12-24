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
// package org.allbinary.game.ag.ai
// import org.allbinary.ai.ArtificialIntelligenceInterface
// import org.allbinary.game.ai.ArtificialIntelligenceInterfaceFactoryInterface
// import org.allbinary.game.configuration.feature.InputFeatureFactory
// import org.allbinary.game.input.GameInput
// import org.allbinary.layer.AllBinaryLayer
// import org.allbinary.util.ABHashtable

@global export class KeyPressesAIFactory extends JObject implements ArtificialIntelligenceInterfaceFactoryInterface {

    jclassName(): string {
        return "org.allbinary.game.ag.ai.KeyPressesAIFactory";
    }

    jinit_KeyPressesAIFactory_0(): KeyPressesAIFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    getInstance3(hashtable: ABHashtable | null, ownerLayerInterface: AllBinaryLayer | null, gameInput: GameInput | null): ArtificialIntelligenceInterface | null {
        if (JThrowable.pending !== null) return null;
        let isSingleKeyProcessing: bool = jnp<InputFeatureFactory | null>(InputFeatureFactory.getInstance()).isSingleKeyProcessing(); if (JThrowable.pending !== null) return null;
        if (isSingleKeyProcessing) {
            return new KeyPressesAI().jinit_KeyPressesAI_3(hashtable, ownerLayerInterface, gameInput);
        } else {
            return new MultiKeyPressesAI().jinit_MultiKeyPressesAI_3(hashtable, ownerLayerInterface, gameInput);
        } if (JThrowable.pending !== null) return null;
        return null;
    }
}

