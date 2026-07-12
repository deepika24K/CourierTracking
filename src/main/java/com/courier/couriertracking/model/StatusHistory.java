/*package com.courier.couriertracking.model;

public class StatusHistory {

}*/
package com.courier.couriertracking.model;

import java.time.LocalDateTime;

public class StatusHistory {

    private String status;
    private String location;
    private LocalDateTime updatedTime;

    public StatusHistory() {
    }

    public StatusHistory(String status, String location, LocalDateTime updatedTime) {
        this.status = status;
        this.location = location;
        this.updatedTime = updatedTime;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public LocalDateTime getUpdatedTime() {
        return updatedTime;
    }

    public void setUpdatedTime(LocalDateTime updatedTime) {
        this.updatedTime = updatedTime;
    }
}
