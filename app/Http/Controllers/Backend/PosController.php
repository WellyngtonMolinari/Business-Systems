<?php

namespace App\Http\Controllers\Backend;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Product;
use App\Models\Customer;
use Darryldecode\Cart\Facades\CartFacade; // Import the Cart Facade

class PosController extends Controller
{
    public function Pos(){
        $product = Product::latest()->get();
        $customer = Customer::latest()->get();
        return view('backend.pos.pos_page',compact('product','customer'));
    } // End Method

    public function AddCart(Request $request){

        CartFacade::add([
            'id' => $request->id, 
            'name' => $request->name,
            'price' => $request->price, 
            'quantity' => $request->qty,
            'attributes' => [array()]]);


         $notification = array(
            'message' => 'Product Added Successfully',
            'alert-type' => 'success'
        );

        return redirect()->back()->with($notification);


    } // End Method 

    public function AllItem(){

        $product_item = CartFacade::getContent();

        return view('backend.pos.text_item',compact('product_item'));

    } // End Method 
}
