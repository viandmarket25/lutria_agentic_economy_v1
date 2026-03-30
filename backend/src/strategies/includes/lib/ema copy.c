#include <node_api.h>
#include <stdlib.h>

static napi_value CalculateEMA(napi_env env, napi_callback_info info) {
    size_t argc = 2;
    napi_value args[2];
    if (napi_get_cb_info(env, info, &argc, args, NULL, NULL) != napi_ok) {
        napi_throw_error(env, NULL, "Failed to parse arguments");
        return NULL;
    }

    void* data;
    size_t length;
    napi_typedarray_type type;
    napi_value input_buffer;
    size_t offset;
    
    // Verify input array type and get data
    if (napi_get_typedarray_info(env, args[0], &type, &length, &data, &input_buffer, &offset) != napi_ok) {
        napi_throw_error(env, NULL, "Invalid input array");
        return NULL;
    }
    
    if (type != napi_float64_array) {
        napi_throw_error(env, NULL, "Input must be Float64Array");
        return NULL;
    }

    double* input = (double*)data;
    int32_t period;
    napi_get_value_int32(env, args[1], &period);

    // Allocate result buffer
    void* result_data;
    napi_value result_arraybuffer;
    if (napi_create_arraybuffer(env, length * sizeof(double), &result_data, &result_arraybuffer) != napi_ok) {
        napi_throw_error(env, NULL, "Failed to create output buffer");
        return NULL;
    }

    double* results = (double*)result_data;
    
    // Copy first value
    results[0] = input[0];
    double k = 2.0 / (period + 1);
    
    // Calculate EMA
    for (size_t i = 1; i < length; i++) {
        results[i] = (input[i] * k) + (results[i-1] * (1.0 - k));
    }

    // Create TypedArray from buffer
    napi_value output_array;
    if (napi_create_typedarray(env, napi_float64_array, length, result_arraybuffer, 0, &output_array) != napi_ok) {
        napi_throw_error(env, NULL, "Failed to create output array");
        return NULL;
    }
    
    return output_array;
}

static napi_value Init(napi_env env, napi_value exports) {
    napi_value fn;
    napi_create_function(env, NULL, 0, CalculateEMA, NULL, &fn);
    napi_set_named_property(env, exports, "calculateEMA", fn);
    return exports;
}

NAPI_MODULE(NODE_GYP_MODULE_NAME, Init)
