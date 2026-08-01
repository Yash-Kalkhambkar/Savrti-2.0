package com.savrti.plantexchange.dto;

import java.time.LocalDateTime;

import com.savrti.plantexchange.entity.Request;
import com.savrti.plantexchange.entity.RequestStatus;

public class RequestResponseDTO {

    private Long id;
    private PlantResponseDTO plant;
    private UserResponseDTO requester;
    private RequestStatus requestStatus;
    private String message;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public RequestResponseDTO() {}

    public RequestResponseDTO(Request request) {
        this.id            = request.getId();
        this.plant         = new PlantResponseDTO(request.getPlant());
        this.requester     = new UserResponseDTO(request.getRequester());
        this.requestStatus = request.getRequestStatus();
        this.message       = request.getMessage();
        this.createdAt     = request.getCreatedAt();
        this.updatedAt     = request.getUpdatedAt();
    }

    public Long getId() { return id; }
    public PlantResponseDTO getPlant() { return plant; }
    public UserResponseDTO getRequester() { return requester; }
    public RequestStatus getRequestStatus() { return requestStatus; }
    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
}
