import urllib.request, json, time
from datetime import datetime, timezone

RPC = "https://polygon-bor-rpc.publicnode.com"
POOL = "0x538507837a1efd908256bebad95d9d266479c298"
USDC = "0x3c499c542cef5e3811e1192ce70d8cc03d5c3359"
RWAB = "0x64d4eb4819e03d844dd6525c9899569271320243"

def rpc(method, params):
    body = json.dumps({
        "jsonrpc": "2.0",
        "method": method,
        "params": params,
        "id": 1
    }).encode()
    req = urllib.request.Request(
        RPC, data=body,
        headers={"Content-Type": "application/json"}
    )
    result = json.loads(
        urllib.request.urlopen(req, timeout=30).read()
    )
    if "error" in result:
        raise Exception(result["error"])
    return result["result"]

def call(address, data):
    return rpc("eth_call", [{"to": address, "data": data}, "latest"])

try:
    chain = int(rpc("eth_chainId", []), 16)
    if chain != 137:
        raise Exception("Network is not Polygon")

    token0 = "0x" + call(POOL, "0x0dfe1681")[-40:]
    token1 = "0x" + call(POOL, "0xd21220a7")[-40:]

    if token0.lower() != USDC.lower():
        raise Exception("TOKEN0 is not expected USDC")
    if token1.lower() != RWAB.lower():
        raise Exception("TOKEN1 is not expected RWAB")

    slot = call(POOL, "0x3850c7bd")
    sqrt_price = int(slot[2:66], 16)

    rwab_per_usdc = (sqrt_price / 2**96)**2 * 10**(6-18)
    price = 1.0 / rwab_per_usdc
    block = int(rpc("eth_blockNumber", []), 16)

    output = {
        "asset": "RWAB",
        "quote_asset": "USDC",
        "chain": "Polygon",
        "chain_id": 137,
        "source": "Uniswap V3",
        "pool_address": POOL,
        "token_address": RWAB,
        "quote_token_address": USDC,
        "price_usdc": price,
        "price_usd_approx": price,
        "block_number": block,
        "timestamp_utc": datetime.now(timezone.utc).isoformat(),
        "price_method": "Uniswap V3 slot0 sqrtPriceX96",
        "status": "success"
    }

    with open("rwab_uniswap_price.json", "w") as f:
        json.dump(output, f, indent=2)

    print(json.dumps(output, indent=2))
    print("\nPASS: rwab_uniswap_price.json created")

except Exception as e:
    print("FAIL:", str(e))
